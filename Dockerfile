# anflex-awards-frontend: site do quiz (React + TypeScript) servido pelo nginx.
# O nginx também repassa /api (com WebSocket) e /media para a API em $API_URL.
FROM node:22-alpine AS build
WORKDIR /web
COPY package.json package-lock.json ./
RUN npm ci
COPY . ./
RUN npm run build

FROM nginx:1.27-alpine
ENV API_URL=http://backend:8080
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /web/dist /usr/share/nginx/html
EXPOSE 80
