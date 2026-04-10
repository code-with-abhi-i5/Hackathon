#!/bin/bash

# test_api.sh - Automated test script

BASE_URL="http://localhost:8000"

echo "Testing API endpoints..."

# Health check
echo "Health check:"
curl -s $BASE_URL/health

echo -e "\n\nRegister test user:"
curl -s -X POST $BASE_URL/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "aadhaar_hash": "hash123",
    "preferred_language": "en"
  }'

echo -e "\n\nLogin:"
TOKEN=$(curl -s -X POST $BASE_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }' | jq -r '.access_token')

echo "Token: $TOKEN"

# Add more tests here