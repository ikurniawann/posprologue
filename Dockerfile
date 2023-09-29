FROM node:19 as dependencies
WORKDIR /alaya-dashboard
COPY . .
RUN yarn install
RUN yarn run build
EXPOSE 3000
CMD ["yarn", "start"]
