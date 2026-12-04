// Parses JSON-LD blocks and builds one graph per view, merged by @id.

export const typesOf = (node) => {
  const t = node?.['@type'];
  return Array.isArray(t) ? t : t ? [t] : [];
};

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

// A reference is an object with @id and nothing else except an optional @type
export const isReference = (o) => {
  if (!isObj(o) || !o['@id']) return false;
  const keys = Object.keys(o).filter((k) => k !== '@id' && k !== '@type' && k !== '@context');
  return keys.length === 0;
};

export function parseBlocks(rawBlocks) {
  return rawBlocks.map((b) => {
    const text = b.text.trim();
    try {
      const data = JSON.parse(text);
      return { ...b, data, parseError: null };
    } catch (e) {
      return { ...b, data: null, parseError: e.message };
    }
  });
}

// Top-level nodes of one block (handles @graph, arrays, single objects)
function topNodes(data) {
  if (Array.isArray(data)) return data.flatMap(topNodes);
  if (!isObj(data)) return [];
  if (Array.isArray(data['@graph'])) return data['@graph'].filter(isObj);
  return [data];
}

// Visit every object in a value, with its JSON path
export function walk(value, fn, path = '$', parentKey = null) {
  if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, fn, `${path}[${i}]`, parentKey));
  } else if (isObj(value)) {
    fn(value, path, parentKey);
    for (const [k, v] of Object.entries(value)) {
      if (k === '@context') continue;
      walk(v, fn, `${path}.${k}`, k);
    }
  }
}

// Builds the view: list of nodes keyed by @id (or anonymous), plus all typed items and references.
export function buildView(blocks) {
  const byId = new Map();
  const anonymous = [];
  const allTyped = []; // every object with @type (incl. nested), for rich result detection
  const references = [];

  blocks.forEach((b) => {
    if (!b.data) return;
    const tops = topNodes(b.data);
    tops.forEach((node, i) => {
      const where = { block: b.index, location: b.location, origin: b.origin || 'server' };
      walk(node, (obj, path, parentKey) => {
        const isTop = path === '$';
        if (typesOf(obj).length && !isReference(obj)) {
          allTyped.push({ node: obj, path: `block${b.index}.node${i}${path.slice(1)}`, ...where, top: isTop });
        }
        if (!isTop && isReference(obj)) {
          references.push({ id: obj['@id'], withType: typesOf(obj).length > 0, from: `block${b.index}.node${i}${path.slice(1)}`, key: parentKey, ...where });
        }
        // Register nodes that carry an @id and real properties (top-level or nested definitions)
        if (obj['@id'] && !isReference(obj)) {
          const id = obj['@id'];
          const entry = byId.get(id) || { id, types: new Set(), props: {}, definedIn: [], conflicts: [] };
          typesOf(obj).forEach((t) => entry.types.add(t));
          for (const [k, v] of Object.entries(obj)) {
            if (k === '@id' || k === '@type' || k === '@context') continue;
            if (k in entry.props && JSON.stringify(entry.props[k]) !== JSON.stringify(v)) {
              entry.conflicts.push(k);
            }
            if (!(k in entry.props)) entry.props[k] = v;
          }
          entry.definedIn.push({ ...where, nested: !isTop });
          byId.set(id, entry);
        } else if (isTop && !obj['@id']) {
          anonymous.push({ types: typesOf(obj), props: obj, definedIn: [where] });
        }
      });
    });
  });

  const nodes = [...byId.values()].map((e) => ({
    id: e.id,
    types: [...e.types],
    props: e.props,
    definedIn: e.definedIn,
    conflicts: [...new Set(e.conflicts)]
  }));
  return { nodes, anonymous, allTyped, references };
}

// Short readable summary of a node's main properties (for the table view)
export function summarize(props) {
  const pick = ['name', 'headline', 'url', 'datePublished', 'dateModified', 'uploadDate'];
  const out = {};
  for (const k of pick) if (props[k] !== undefined) out[k] = props[k];
  for (const k of ['author', 'reviewedBy', 'publisher', 'isPartOf', 'mainEntity', 'about', 'breadcrumb', 'provider', 'areaServed', 'containedInPlace', 'isRelatedTo']) {
    const v = props[k];
    if (v === undefined) continue;
    const arr = Array.isArray(v) ? v : [v];
    out[k] = arr.map((x) => (isObj(x) ? x['@id'] || x.name || typesOf(x).join('/') : x));
    if (out[k].length === 1) out[k] = out[k][0];
  }
  if (Array.isArray(props.itemListElement)) out.items = props.itemListElement.length;
  if (Array.isArray(props.mainEntity)) out.questions = props.mainEntity.length;
  return out;
}
