FROM node:22.17.1-alpine AS base
WORKDIR /app
RUN npm i -g pnpm
# Install dependencies only when needed
COPY package.json package-lock.json pnpm-lock.yaml ./
RUN pnpm i --only=production

FROM base AS builder
COPY --from=base /app/node_modules ./node_modules
COPY . .
COPY .env.local .env.local
RUN pnpm build

FROM base AS runner
WORKDIR /app

# Copy only the built output and needed files
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Next.js automatically uses PORT env var
ENV PORT=3000
EXPOSE 3000

CMD ["npm", "start"]
