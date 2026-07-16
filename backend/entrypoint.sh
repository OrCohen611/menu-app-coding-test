#!/bin/sh
# Wait for Postgres to become available
echo "Waiting for database to be ready..."
until pg_isready -h "$DATABASE_HOST" -U "$DATABASE_USER"; do
  sleep 1
done

if [ "$MIX_ENV" = "test" ]; then
  echo "Database is ready! Test environment detected, skipping dev database setup..."
else
  echo "Database is ready! Running database setup..."
  mix ecto.setup
fi

if [ $# -gt 0 ]; then
  echo "Executing command: $*"
  exec "$@"
else
  echo "Starting Phoenix server..."
  exec mix phx.server
fi
