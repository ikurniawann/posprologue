FROM node:19 as dependencies
WORKDIR /alaya-dashboard
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
