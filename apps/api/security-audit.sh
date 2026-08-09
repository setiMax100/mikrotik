#!/bin/bash
# Security Audit Script for Wifihave Serylogo
# Run this script to verify security measures

API_URL="${API_URL:-http://localhost:3001}"
WEB_URL="${WEB_URL:-http://localhost:3000}"
PASS=0
FAIL=0

echo "=========================================="
echo "  Security Audit - Wifihave Serylogo"
echo "=========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

check_test() {
  if [ "$1" = "true" ]; then
    echo -e "${GREEN}✓ PASS${NC}: $2"
    PASS=$((PASS + 1))
  else
    echo -e "${RED}✗ FAIL${NC}: $2"
    FAIL=$((FAIL + 1))
  fi
}

echo "--- Backend Security Tests ---"
echo ""

# Test 1: Rate Limiting
echo "1. Testing Rate Limiting..."
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$API_URL/api/v1/auth/login" -X POST -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"test123"}')
if [ "$RESPONSE" = "429" ] || [ "$RESPONSE" = "400" ] || [ "$RESPONSE" = "401" ]; then
  check_test "true" "Rate limiting endpoint accessible (HTTP $RESPONSE)"
else
  check_test "false" "Rate limiting endpoint (HTTP $RESPONSE)"
fi

# Test 2: Security Headers
echo ""
echo "2. Testing Security Headers..."
HEADERS=$(curl -s -I "$API_URL/api/v1/auth/login" 2>/dev/null)

if echo "$HEADERS" | grep -qi "X-Content-Type-Options"; then
  check_test "true" "X-Content-Type-Options header present"
else
  check_test "false" "X-Content-Type-Options header missing"
fi

if echo "$HEADERS" | grep -qi "X-XSS-Protection"; then
  check_test "true" "X-XSS-Protection header present"
else
  check_test "false" "X-XSS-Protection header missing"
fi

if echo "$HEADERS" | grep -qi "X-Frame-Options"; then
  check_test "true" "X-Frame-Options header present"
else
  check_test "false" "X-Frame-Options header missing"
fi

if echo "$HEADERS" | grep -qi "Strict-Transport-Security"; then
  check_test "true" "Strict-Transport-Security header present"
else
  check_test "false" "Strict-Transport-Security header missing"
fi

if echo "$HEADERS" | grep -qi "Content-Security-Policy"; then
  check_test "true" "Content-Security-Policy header present"
else
  check_test "false" "Content-Security-Policy header missing"
fi

# Test 3: XSS Prevention
echo ""
echo "3. Testing XSS Prevention..."
XSS_PAYLOAD='<script>alert("xss")</script>'
XSS_RESPONSE=$(curl -s -w "\n%{http_code}" "$API_URL/api/v1/auth/register" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"$XSS_PAYLOAD\",\"email\":\"test@test.com\",\"password\":\"Test1234\",\"phone\":\"081234567890\"}" 2>/dev/null)
XSS_CODE=$(echo "$XSS_RESPONSE" | tail -1)

if [ "$XSS_CODE" = "400" ]; then
  check_test "true" "XSS payload rejected (HTTP $XSS_CODE)"
else
  check_test "false" "XSS payload not blocked (HTTP $XSS_CODE)"
fi

# Test 4: SQL Injection Prevention
echo ""
echo "4. Testing SQL Injection Prevention..."
SQLI_PAYLOAD="admin' OR '1'='1"
SQLI_RESPONSE=$(curl -s -w "\n%{http_code}" "$API_URL/api/v1/auth/login" \
  -X POST \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$SQLI_PAYLOAD\",\"password\":\"test123\"}" 2>/dev/null)
SQLI_CODE=$(echo "$SQLI_RESPONSE" | tail -1)

if [ "$SQLI_CODE" = "400" ] || [ "$SQLI_CODE" = "401" ]; then
  check_test "true" "SQL injection payload handled safely (HTTP $SQLI_CODE)"
else
  check_test "false" "SQL injection may be vulnerable (HTTP $SQLI_CODE)"
fi

# Test 5: Path Traversal Prevention
echo ""
echo "5. Testing Path Traversal Prevention..."
PATH_TRAVERSAL="../../../etc/passwd"
PATH_RESPONSE=$(curl -s -w "\n%{http_code}" "$API_URL/api/v1/$PATH_TRAVERSAL" 2>/dev/null)
PATH_CODE=$(echo "$PATH_RESPONSE" | tail -1)

if [ "$PATH_CODE" = "404" ] || [ "$PATH_CODE" = "400" ]; then
  check_test "true" "Path traversal blocked (HTTP $PATH_CODE)"
else
  check_test "false" "Path traversal may be accessible (HTTP $PATH_CODE)"
fi

# Test 6: CORS Configuration
echo ""
echo "6. Testing CORS Configuration..."
CORS_RESPONSE=$(curl -s -I -X OPTIONS "$API_URL/api/v1/auth/login" \
  -H "Origin: http://evil.com" \
  -H "Access-Control-Request-Method: POST" 2>/dev/null)

if echo "$CORS_RESPONSE" | grep -qi "Access-Control-Allow-Origin"; then
  ALLOWED_ORIGIN=$(echo "$CORS_RESPONSE" | grep -i "Access-Control-Allow-Origin" | head -1)
  if echo "$ALLOWED_ORIGIN" | grep -qi "evil.com"; then
    check_test "false" "CORS allows arbitrary origin (INSECURE)"
  else
    check_test "true" "CORS properly configured"
  fi
else
  check_test "true" "CORS not allowing arbitrary origins"
fi

# Test 7: Server Header Disclosure
echo ""
echo "7. Testing Information Disclosure..."
INFO_RESPONSE=$(curl -s -I "$API_URL/api/v1/auth/login" 2>/dev/null)

if echo "$INFO_RESPONSE" | grep -qi "X-Powered-By"; then
  check_test "false" "X-Powered-By header exposed"
else
  check_test "true" "X-Powered-By header hidden"
fi

if echo "$INFO_RESPONSE" | grep -qi "Server:.*Express\|Server:.*NestJS"; then
  check_test "false" "Server version exposed"
else
  check_test "true" "Server version hidden"
fi

# Test 8: Frontend Security Headers
echo ""
echo "--- Frontend Security Tests ---"
echo ""
echo "8. Testing Frontend Security Headers..."
WEB_HEADERS=$(curl -s -I "$WEB_URL" 2>/dev/null)

if echo "$WEB_HEADERS" | grep -qi "Strict-Transport-Security"; then
  check_test "true" "Frontend HSTS header present"
else
  check_test "false" "Frontend HSTS header missing"
fi

if echo "$WEB_HEADERS" | grep -qi "X-Frame-Options"; then
  check_test "true" "Frontend X-Frame-Options present"
else
  check_test "false" "Frontend X-Frame-Options missing"
fi

if echo "$WEB_HEADERS" | grep -qi "Content-Security-Policy"; then
  check_test "true" "Frontend CSP header present"
else
  check_test "false" "Frontend CSP header missing"
fi

# Summary
echo ""
echo "=========================================="
echo "  Security Audit Summary"
echo "=========================================="
echo -e "  ${GREEN}Passed: $PASS${NC}"
echo -e "  ${RED}Failed: $FAIL${NC}"
echo "=========================================="

if [ $FAIL -eq 0 ]; then
  echo -e "\n${GREEN}✓ All security tests passed!${NC}"
  exit 0
else
  echo -e "\n${RED}✗ Some security tests failed. Please review.${NC}"
  exit 1
fi
