FROM elixir:1.18.4-alpine

# Install build dependencies, postgres client (for pg_isready), and inotify-tools
RUN apk add --no-cache build-base git postgresql-client inotify-tools

# Prepare build folder
WORKDIR /app

# Install hex + rebar
RUN mix local.hex --force && \
    mix local.rebar --force

# Copy mix files
COPY mix.exs mix.lock ./

# Fetch and compile dependencies
RUN mix deps.get && mix deps.compile

# Copy application source
COPY config ./config
COPY lib ./lib
COPY priv ./priv
COPY entrypoint.sh ./

# Set environment
ENV MIX_ENV=dev

EXPOSE 4000

# Run entrypoint
ENTRYPOINT ["/app/entrypoint.sh"]
