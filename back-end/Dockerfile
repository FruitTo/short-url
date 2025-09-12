FROM node:22.19.0-alpine
WORKDIR /back-end
COPY . .
RUN npm install
RUN npm install -g ts-node
RUN npm install -g nodemon
EXPOSE 3000
CMD ["nodemon", "--exec", "ts-node", "./app/index.ts"]