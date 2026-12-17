# syntax=docker/dockerfile:1

# --- Stage 1: Build Frontend ERP SPA ---
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY frontend/package.json ./frontend/package.json
COPY website/package.json ./website/package.json

RUN npm ci --workspace=frontend --include-workspace-root

COPY frontend ./frontend

ARG VITE_APP_NAME="Hargeisa Electronics"
ARG VITE_APP_ENV="production"
ARG VITE_DEFAULT_CURRENCY="USD"
ARG VITE_SECONDARY_CURRENCY="SLSH"
ARG VITE_DEFAULT_TIMEZONE="Africa/Mogadishu"
ARG VITE_SUPABASE_URL=""
ARG VITE_SUPABASE_PUBLISHABLE_KEY=""

ENV VITE_APP_NAME=$VITE_APP_NAME \
    VITE_APP_ENV=$VITE_APP_ENV \
    VITE_DEFAULT_CURRENCY=$VITE_DEFAULT_CURRENCY \
    VITE_SECONDARY_CURRENCY=$VITE_SECONDARY_CURRENCY \
    VITE_DEFAULT_TIMEZONE=$VITE_DEFAULT_TIMEZONE \
    VITE_SUPABASE_URL=$VITE_SUPABASE_URL \
    VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

RUN npm run build:frontend

# --- Stage 2: Serve with hardened non-root Nginx ---
FROM nginx:1.27-alpine AS runner

COPY docker/nginx/spa.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/frontend/dist /usr/share/nginx/html

RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/log/nginx /etc/nginx/conf.d \
    && touch /var/run/nginx.pid \
    && chown -R nginx:nginx /var/run/nginx.pid

USER nginx
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
