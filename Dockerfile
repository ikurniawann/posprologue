FROM node:19 as builder
WORKDIR /
COPY . .
RUN npm i -g serve
RUN yarn install
RUN yarn build
EXPOSE 3000
CMD ["serve", "-s", "build"]
