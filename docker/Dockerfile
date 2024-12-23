FROM node:18.20.4 AS builder

WORKDIR /home/siem-ui

COPY . .

RUN yarn install

RUN npm install -g npm@10.9.2

RUN npm run build:prod

FROM nginx:latest

WORKDIR /home/siem-ui

COPY --from=builder /home/siem-ui/dist/. .

COPY ./docker/nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 8083
