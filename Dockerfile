FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33
RUN mkdir -p /work/app && chown node:node /work/app
USER node
WORKDIR /work/app
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --ignore-scripts
# Only what the build needs, so no other file ends up in the image. A new folder needs its own line here.
COPY --chown=node:node ace.js adonisrc.ts tsconfig.json ./
COPY --chown=node:node app ./app
COPY --chown=node:node bin ./bin
COPY --chown=node:node config ./config
COPY --chown=node:node resources ./resources
COPY --chown=node:node scripts ./scripts
COPY --chown=node:node start ./start
RUN npm run build
ENV NODE_ENV=production
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 CMD node -e 'fetch("http://127.0.0.1:" + (process.env.PORT || 3333) + (process.env.FLISK_HEALTH_PATH || "/"), { redirect: "manual" }).then(r => process.exit(r.status < 400 ? 0 : 1), () => process.exit(1))'
# Listens on all interfaces and on the port Flisk assigns in PORT.
CMD ["npm", "start"]
