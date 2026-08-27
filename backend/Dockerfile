# Build stage
FROM node:20-alpine

WORKDIR /app

# Copy package files from the cp and elemets are needs to understand everwhere

COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Environment variables
ENV PORT=5000
ENV NODE_ENV=production

# Expose port
EXPOSE 5000

# Start the application
CMD ["npm", "start"]
