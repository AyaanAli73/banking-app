# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Install dependencies for Prisma and native extensions
RUN apk add --no-cache openssl python3 make g++

COPY package*.json ./
COPY prisma ./prisma/

# Install all dependencies (including dev dependencies for build)
RUN npm ci

COPY . .

# Generate Prisma client and build the NestJS app
RUN npx prisma generate
RUN npm run build

# Stage 2: Production Dependencies
FROM node:20-alpine AS deps

WORKDIR /usr/src/app
RUN apk add --no-cache openssl

COPY package*.json ./
COPY prisma ./prisma/

# Install only production dependencies
RUN npm ci --omit=dev
RUN npx prisma generate

# Stage 3: Production Image
FROM node:20-alpine AS production

WORKDIR /usr/src/app

RUN apk add --no-cache openssl dumb-init

# Use a non-root user for security
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

COPY --from=deps /usr/src/app/node_modules ./node_modules
COPY --from=deps /usr/src/app/package.json ./package.json
COPY --from=deps /usr/src/app/prisma ./prisma
COPY --from=builder /usr/src/app/dist ./dist

USER nestjs

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

# Use dumb-init to handle PID 1 properly
CMD ["dumb-init", "node", "dist/main"]
