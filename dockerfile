# Use Node.js LTS
FROM node:22-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies (including dev if you want tests inside container)
RUN npm install

# Copy the rest of the project files
COPY . .

# Expose backend port
EXPOSE 5000

# Command to run the app
CMD ["npm", "start"]
