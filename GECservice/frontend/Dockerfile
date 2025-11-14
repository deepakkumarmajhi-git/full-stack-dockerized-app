# --- Build Stage ---
FROM node:18 AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# --- Nginx Stage ---
FROM nginx:alpine

# Clear default nginx html folder
RUN rm -rf /usr/share/nginx/html/*

# Copy the Vite build output (your actual folder is /build)
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
