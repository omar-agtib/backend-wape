FROM node:18-alpine

WORKDIR /app

# Install global Nest CLI
RUN npm install -g @nestjs/cli

# Copy package files first for caching
COPY package*.json ./
RUN npm install

# Copy the rest of the app
COPY . .

EXPOSE 3001

CMD ["npm", "run", "start:dev"]