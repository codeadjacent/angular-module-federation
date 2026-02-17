# Stage 1: Build the Angular app
FROM node:22-alpine AS builder
WORKDIR /app

# Copy dependency files first for better layer caching
COPY package*.json ./
RUN npm ci --prefer-offline

# Copy the rest of the source code
COPY . .

# Always build the shared-ui library first (required by all apps)
RUN npx ng build shared-ui

# Build argument for selecting which project to build
ARG PROJECT_NAME=shell
RUN npx ng build ${PROJECT_NAME} --configuration=production

# Stage 2: Serve via Nginx
FROM nginx:1.27-alpine

ARG PROJECT_NAME=shell
COPY --from=builder /app/dist/${PROJECT_NAME}/browser /usr/share/nginx/html
COPY nginx/app.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
