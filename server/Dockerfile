# ===========================================
# Love Letters - Docker Configuration
# Multi-stage build for Express + React
# ===========================================

# Stage 1: Build Frontend
FROM node:20-alpine AS frontend-builder

WORKDIR /app

# Copy frontend package files
COPY client/package.json client/package-lock.json ./

# Install dependencies
RUN npm ci

# Copy frontend source
COPY client/ ./

# Build React app
RUN npm run build

# Stage 2: Production Server
FROM node:20-alpine AS production

WORKDIR /app

# Install build dependencies for better-sqlite3
RUN apk add --no-cache python3 make g++

# Copy package files
COPY server/package.json server/package-lock.json ./

# Install dependencies
RUN npm ci --only=production

# Copy server source
COPY server/ ./

# Copy built frontend from builder stage
COPY --from=frontend-builder /app/dist ./public

# Create database directory
RUN mkdir -p /app/db

# Set environment
ENV NODE_ENV=production
ENV PORT=3001

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

# Start server
CMD ["node", "index.js"]