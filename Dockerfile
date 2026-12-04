# Playwright's image ships Chromium and all its system libraries.
# Keep the tag in sync with the playwright version in package-lock.json.
FROM mcr.microsoft.com/playwright:v1.65.1-jammy

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --chown=pwuser:pwuser . .
RUN chown -R pwuser:pwuser /app

USER pwuser

EXPOSE 3000
CMD ["node", "server.js"]
