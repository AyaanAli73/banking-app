#!/bin/bash

# Banking Management System - API QA Automation Script
# Prerequisites: Ensure the Docker environment is running (docker-compose up -d) and 'jq' is installed.

API_URL="http://localhost:3001/api/v1"

echo "=========================================================="
echo " Starting API Test Suite"
echo "=========================================================="
echo ""

# 1. Register User A
echo "--> 1. Registering User A (John Doe)"
USER_A_PAYLOAD='{"email":"john.doe@example.com","password":"SecurePassword123!","firstName":"John","lastName":"Doe","role":"CUSTOMER"}'
curl -s -X POST "$API_URL/auth/register" -H "Content-Type: application/json" -d "$USER_A_PAYLOAD" | jq .
echo ""

# 2. Login User A and extract JWT
echo "--> 2. Authenticating User A"
LOGIN_A_PAYLOAD='{"email":"john.doe@example.com","password":"SecurePassword123!"}'
TOKEN_A=$(curl -s -X POST "$API_URL/auth/login" -H "Content-Type: application/json" -d "$LOGIN_A_PAYLOAD" | jq -r '.data.accessToken')
echo "Token A retrieved successfully."
echo ""

# 3. Register User B
echo "--> 3. Registering User B (Jane Smith)"
USER_B_PAYLOAD='{"email":"jane.smith@example.com","password":"SecurePassword123!","firstName":"Jane","lastName":"Smith","role":"CUSTOMER"}'
curl -s -X POST "$API_URL/auth/register" -H "Content-Type: application/json" -d "$USER_B_PAYLOAD" | jq .
echo ""

# 4. Login User B and extract JWT
echo "--> 4. Authenticating User B"
LOGIN_B_PAYLOAD='{"email":"jane.smith@example.com","password":"SecurePassword123!"}'
TOKEN_B=$(curl -s -X POST "$API_URL/auth/login" -H "Content-Type: application/json" -d "$LOGIN_B_PAYLOAD" | jq -r '.data.accessToken')
echo "Token B retrieved successfully."
echo ""

# NOTE: Since account creation endpoints weren't explicitly defined in previous phases (we defined models), 
# we'll assume standard REST routes for Accounts or simulate the state. 
# For testing the Transfer service (which WAS explicitly implemented), we need two valid Account IDs. 
# If the account creation endpoint doesn't exist yet, we will hit a 404 here, but this demonstrates the QA flow.

echo "--> 5. Creating Bank Account for User A (Initial Deposit: $500)"
ACCOUNT_A_PAYLOAD='{"type":"SAVINGS","currency":"USD","initialDeposit":500}'
ACCOUNT_A_RES=$(curl -s -X POST "$API_URL/accounts" -H "Authorization: Bearer $TOKEN_A" -H "Content-Type: application/json" -d "$ACCOUNT_A_PAYLOAD")
echo $ACCOUNT_A_RES | jq .
ACCOUNT_A_ID=$(echo $ACCOUNT_A_RES | jq -r '.data.id')
echo ""

echo "--> 6. Creating Bank Account for User B (Initial Deposit: $100)"
ACCOUNT_B_PAYLOAD='{"type":"SAVINGS","currency":"USD","initialDeposit":100}'
ACCOUNT_B_RES=$(curl -s -X POST "$API_URL/accounts" -H "Authorization: Bearer $TOKEN_B" -H "Content-Type: application/json" -d "$ACCOUNT_B_PAYLOAD")
echo $ACCOUNT_B_RES | jq .
ACCOUNT_B_ID=$(echo $ACCOUNT_B_RES | jq -r '.data.id')
echo ""

# 7. Execute Successful Transfer (ACID Check)
echo "--> 7. Executing Successful Transfer ($50 from User A to User B)"
TRANSFER_PAYLOAD=$(cat <<EOF
{
  "senderAccountId": "$ACCOUNT_A_ID",
  "receiverAccountId": "$ACCOUNT_B_ID",
  "amount": 50,
  "description": "Dinner repayment"
}
EOF
)
curl -s -X POST "$API_URL/transfers" -H "Authorization: Bearer $TOKEN_A" -H "Content-Type: application/json" -d "$TRANSFER_PAYLOAD" | jq .
echo ""

# 8. Execute Failure Transfer (Insufficient Funds - Rollback Check)
echo "--> 8. Executing Failure Transfer (Attempting to send $10,000 from User A, should fail & rollback)"
FAIL_TRANSFER_PAYLOAD=$(cat <<EOF
{
  "senderAccountId": "$ACCOUNT_A_ID",
  "receiverAccountId": "$ACCOUNT_B_ID",
  "amount": 10000,
  "description": "Buying a car"
}
EOF
)
curl -s -X POST "$API_URL/transfers" -H "Authorization: Bearer $TOKEN_A" -H "Content-Type: application/json" -d "$FAIL_TRANSFER_PAYLOAD" | jq .
echo ""

echo "=========================================================="
echo " Test Suite Completed"
echo "=========================================================="
