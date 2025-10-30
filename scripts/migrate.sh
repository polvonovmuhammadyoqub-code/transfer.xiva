#!/bin/bash

# This script is for running database migrations for the transfer.xiva application.

set -e

# Navigate to the backend directory
cd ../backend

# Run the Prisma migrate command
npx prisma migrate deploy

echo "Database migrations completed successfully."