# ---- Stage 1: Build the React app ----
FROM node:18-alpine AS build

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app's source code
COPY . .

# Build the production-ready React app
RUN npm run build

# ---- Stage 2: Serve the built app with nginx ----
FROM nginx:alpine

# Copy build output from Stage 1 into nginx's html folder
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 80 (nginx default)
EXPOSE 80

# Start nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
