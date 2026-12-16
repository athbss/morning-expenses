# Green Invoice API Integration Notes

## Base URLs
- **Production**: `https://api.greeninvoice.co.il/api/v1/`
- **Sandbox**: `https://sandbox.d.greeninvoice.co.il/api/v1/`

## Authentication
- **Method**: JWT Token via Bearer Authorization
- **Header**: `Authorization: Bearer {JWT}`
- **Token Endpoint**: `/account/token`
- **API Key**: Use the provided API key to get JWT token

## Key Endpoints for Expenses

### 1. Get JWT Token
```
POST /account/token
Body: { "id": "API_KEY", "secret": "API_SECRET" }
Response: { "token": "JWT_TOKEN" }
```

### 2. Search Expenses
```
POST /expenses/search
Headers: Authorization: Bearer {JWT}
Body: {
  "fromDate": "YYYY-MM-DD",
  "toDate": "YYYY-MM-DD",
  "description": "string",
  "supplierId": "string",
  "supplierName": "string",
  "number": "string",
  "paid": boolean,
  "status": number,
  "page": number,
  "pageSize": number
}
```

### 3. Get Expense
```
GET /expenses/{id}
Headers: Authorization: Bearer {JWT}
```

### 4. Add Expense
```
POST /expenses
Headers: Authorization: Bearer {JWT}
Body: Expense object
```

### 5. Update Expense
```
PUT /expenses/{id}
Headers: Authorization: Bearer {JWT}
Body: Updated expense object
```

### 6. Delete Expense
```
DELETE /expenses/{id}
Headers: Authorization: Bearer {JWT}
```

### 7. Open Expense
```
POST /expenses/{id}/open
Headers: Authorization: Bearer {JWT}
```

### 8. Close Expense
```
POST /expenses/{id}/close
Headers: Authorization: Bearer {JWT}
```

## Expense Object Structure
```json
{
  "id": "string",
  "number": "string",
  "description": "string",
  "supplierId": "string",
  "supplierName": "string",
  "amount": number,
  "currency": "ILS",
  "amountBeforeVat": number,
  "vat": number,
  "date": "YYYY-MM-DD",
  "dueDate": "YYYY-MM-DD",
  "paid": boolean,
  "status": number,
  "file": "base64 string or URL",
  "accountingClassification": "string",
  "reportingPeriod": "YYYY-MM"
}
```

## Error Handling
- All errors return: `{ "errorCode": number, "errorMessage": "string" }`
- Common error codes:
  - 401: Unauthorized
  - 403: Forbidden
  - 404: Not Found
  - 1004: Invalid JSON
  - 1005: Save error

## Implementation Plan
1. Create GreenInvoiceService class
2. Implement JWT token management (with caching and refresh)
3. Implement expense CRUD operations
4. Add error handling and logging
5. Replace Make webhooks with direct API calls
