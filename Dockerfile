# syntax=docker/dockerfile:1

FROM --platform=$TARGETPLATFORM oven/bun:1.1.9
WORKDIR /app

# Install dependencies
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile

# Copy sources
COPY . .

# App listens on PORT (default in code: 3001)
EXPOSE 3001

CMD ["bun","src/index.ts"]

