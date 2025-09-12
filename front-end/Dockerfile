FROM node:22.19.0-alpine
WORKDIR /front-end
COPY . .
RUN npm install
EXPOSE 5173
CMD ["npm","run", "dev", "--", "--host"]