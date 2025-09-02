FROM node:20-alpine
WORKDIR /app
COPY ./react-floorplan/package*.json .
RUN npm install
COPY ./react-floorplan/* .
EXPOSE 5173
CMD ["npm", "run","dev"]
