# Use the official Node.js runtime as the base image
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Install Playwright and browsers
RUN npx playwright install --with-deps chromium

# Copy the rest of the application
COPY . .

# Create necessary directories
RUN mkdir -p test-results allure-results allure-reports

# Set environment variables
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
ENV CI=true

# Expose port (if needed for reports)
EXPOSE 3000

# Default command
CMD ["npm", "test"]
