# Use Node.js as the base image for building and running the app
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package manager files
COPY package.json package-lock.json ./

# Install dependencies (using npm)
RUN npm install

# Copy the rest of the application files
COPY . .

# Build the app for production
RUN npm run build

# Expose port 5000 (used by `vite preview`)
EXPOSE 5000

# Serve the production build
CMD ["npm", "run", "preview", "--", "--port", "5000"]
