# syntax=docker/dockerfile:1
FROM node:24.23.0-bookworm-slim
LABEL org.opencontainers.image.source="https://github.com/Daniel-Vex/VexPulse-Projects"

WORKDIR /opt/vexprojects
RUN install -d -m 0700 -o node -g node /var/lib/vexprojects
COPY pilot/package.json pilot/
COPY pilot/src/ pilot/src/
COPY pilot/public/ pilot/public/
COPY design/identidade/assinatura/vexprojects-horizontal-branco.svg design/identidade/assinatura/
RUN npm --prefix pilot run check

USER node
EXPOSE 4177
CMD ["node", "pilot/src/main.mjs"]
