# Cardivya API Documentation

## Overview

The Cardivya API provides programmatic access to the platform's features, enabling integration with external systems, mobile applications, and third-party services. The API follows RESTful principles and uses JSON for request and response payloads.

## Base URL

```
Production: https://api.cardivya.com/v1
Staging: https://api-staging.cardivya.com/v1
Development: https://api-dev.cardivya.com/v1
```

## Authentication

All API requests require authentication using OAuth 2.0. The API supports multiple authentication flows depending on the use case.

### OAuth 2.0 Flows

**Authorization Code Flow** is recommended for web applications. Clients redirect users to the authorization endpoint, receive an authorization code, and exchange it for an access token.

**Client Credentials Flow** is used for server-to-server communication where no user context is required.

**Refresh Token Flow** allows clients to obtain new access tokens without requiring user interaction.

### Authentication Headers

```http
Authorization: Bearer {access_token}
Content-Type: application/json
X-API-Version: 1.0
```

### Obtaining Access Tokens

```http
POST /oauth/token
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&
code={authorization_code}&
client_id={client_id}&
client_secret={client_secret}&
redirect_uri={redirect_uri}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "tGzv3JOkF0XG5Qx2TlKWIA",
  "scope": "read write"
}
```

## Rate Limiting

API requests are rate-limited to ensure fair usage and system stability. Rate limits vary by subscription tier:

- **Free Tier**: 100 requests per hour
- **Basic Tier**: 1,000 requests per hour
- **Professional Tier**: 10,000 requests per hour
- **Enterprise Tier**: Custom limits

Rate limit information is included in response headers:

```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1635724800
```

## Error Handling

The API uses standard HTTP status codes and returns detailed error information in JSON format.

### HTTP Status Codes

- **200 OK**: Request succeeded
- **201 Created**: Resource created successfully
- **204 No Content**: Request succeeded with no response body
- **400 Bad Request**: Invalid request parameters
- **401 Unauthorized**: Authentication required or failed
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Resource not found
- **429 Too Many Requests**: Rate limit exceeded
- **500 Internal Server Error**: Server error
- **503 Service Unavailable**: Service temporarily unavailable

### Error Response Format

```json
{
  "error": {
    "code": "INVALID_PARAMETER",
    "message": "The 'date' parameter must be in ISO 8601 format",
    "details": {
      "parameter": "date",
      "provided": "2025-13-01",
      "expected": "YYYY-MM-DD"
    },
    "request_id": "req_1234567890"
  }
}
```

## API Endpoints

### User Management

#### Get Current User

Retrieves information about the authenticated user.

```http
GET /users/me
```

**Response:**
```json
{
  "id": "usr_1234567890",
  "email": "user@example.com",
  "name": "John Doe",
  "date_of_birth": "1980-01-15",
  "gender": "male",
  "phone": "+1234567890",
  "created_at": "2025-01-01T00:00:00Z",
  "subscription_tier": "professional"
}
```

#### Update User Profile

Updates user profile information.

```http
PATCH /users/me
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "+1234567890",
  "preferences": {
    "notifications": {
      "email": true,
      "push": true,
      "sms": false
    }
  }
}
```

### Health Data

#### Get Health Metrics

Retrieves health metrics for a specified time range.

```http
GET /health/metrics?type=heart_rate&start_date=2025-10-01&end_date=2025-10-04
```

**Parameters:**
- `type` (required): Metric type (heart_rate, blood_pressure, steps, sleep, weight)
- `start_date` (required): Start date in ISO 8601 format
- `end_date` (required): End date in ISO 8601 format
- `granularity` (optional): Data granularity (hourly, daily, weekly)

**Response:**
```json
{
  "metric_type": "heart_rate",
  "unit": "bpm",
  "start_date": "2025-10-01T00:00:00Z",
  "end_date": "2025-10-04T23:59:59Z",
  "data_points": [
    {
      "timestamp": "2025-10-01T08:00:00Z",
      "value": 72,
      "source": "apple_watch"
    },
    {
      "timestamp": "2025-10-01T09:00:00Z",
      "value": 75,
      "source": "apple_watch"
    }
  ],
  "statistics": {
    "min": 58,
    "max": 120,
    "average": 72,
    "median": 71
  }
}
```

#### Submit Health Data

Submits health data from external sources.

```http
POST /health/metrics
Content-Type: application/json

{
  "metric_type": "blood_pressure",
  "timestamp": "2025-10-04T08:30:00Z",
  "values": {
    "systolic": 120,
    "diastolic": 80
  },
  "unit": "mmHg",
  "source": "omron_monitor",
  "notes": "Morning reading"
}
```

**Response:**
```json
{
  "id": "metric_1234567890",
  "status": "accepted",
  "created_at": "2025-10-04T08:30:05Z"
}
```

### Analytics & Insights

#### Get Health Insights

Retrieves personalized health insights and recommendations.

```http
GET /analytics/insights
```

**Response:**
```json
{
  "insights": [
    {
      "id": "insight_1234567890",
      "type": "trend",
      "category": "cardiovascular",
      "severity": "info",
      "title": "Heart Rate Trend",
      "description": "Your resting heart rate has decreased by 5 bpm over the past month, indicating improved cardiovascular fitness.",
      "recommendations": [
        "Continue your current exercise routine",
        "Maintain consistent sleep schedule"
      ],
      "data_points": [
        {
          "date": "2025-09-01",
          "value": 72
        },
        {
          "date": "2025-10-01",
          "value": 67
        }
      ],
      "created_at": "2025-10-04T00:00:00Z"
    }
  ],
  "risk_scores": {
    "cardiovascular": {
      "score": 15,
      "level": "low",
      "factors": [
        "Regular exercise",
        "Healthy BMI",
        "No smoking"
      ]
    }
  }
}
```

#### Get Risk Assessment

Retrieves cardiovascular risk assessment based on current health data.

```http
GET /analytics/risk-assessment
```

**Response:**
```json
{
  "assessment_date": "2025-10-04T00:00:00Z",
  "overall_risk": "low",
  "risk_score": 12,
  "risk_factors": [
    {
      "factor": "blood_pressure",
      "status": "normal",
      "value": "120/80 mmHg",
      "impact": "positive"
    },
    {
      "factor": "cholesterol",
      "status": "borderline",
      "value": "200 mg/dL",
      "impact": "neutral"
    }
  ],
  "recommendations": [
    "Continue regular physical activity",
    "Monitor cholesterol levels",
    "Schedule annual checkup"
  ],
  "next_assessment": "2025-11-04T00:00:00Z"
}
```

### Devices & Integrations

#### List Connected Devices

Retrieves list of devices connected to the user's account.

```http
GET /devices
```

**Response:**
```json
{
  "devices": [
    {
      "id": "dev_1234567890",
      "type": "wearable",
      "brand": "Apple",
      "model": "Apple Watch Series 9",
      "connected_at": "2025-01-15T00:00:00Z",
      "last_sync": "2025-10-04T08:00:00Z",
      "status": "active",
      "metrics": ["heart_rate", "steps", "sleep", "ecg"]
    }
  ]
}
```

#### Connect Device

Initiates device connection flow.

```http
POST /devices/connect
Content-Type: application/json

{
  "device_type": "wearable",
  "brand": "Fitbit",
  "authorization_code": "abc123..."
}
```

#### Disconnect Device

Disconnects a device from the user's account.

```http
DELETE /devices/{device_id}
```

### Appointments & Telemedicine

#### List Appointments

Retrieves upcoming and past appointments.

```http
GET /appointments?status=upcoming&limit=10
```

**Response:**
```json
{
  "appointments": [
    {
      "id": "appt_1234567890",
      "type": "telemedicine",
      "provider": {
        "id": "prov_0987654321",
        "name": "Dr. Sarah Johnson",
        "specialty": "Cardiology"
      },
      "scheduled_at": "2025-10-10T14:00:00Z",
      "duration_minutes": 30,
      "status": "confirmed",
      "video_link": "https://zoom.us/j/1234567890",
      "notes": "Follow-up consultation"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "per_page": 10
  }
}
```

#### Schedule Appointment

Schedules a new appointment with a healthcare provider.

```http
POST /appointments
Content-Type: application/json

{
  "provider_id": "prov_0987654321",
  "appointment_type": "telemedicine",
  "scheduled_at": "2025-10-10T14:00:00Z",
  "duration_minutes": 30,
  "reason": "Follow-up consultation",
  "notes": "Discuss recent blood pressure readings"
}
```

### Notifications

#### Get Notifications

Retrieves user notifications.

```http
GET /notifications?status=unread&limit=20
```

**Response:**
```json
{
  "notifications": [
    {
      "id": "notif_1234567890",
      "type": "health_alert",
      "priority": "high",
      "title": "Elevated Heart Rate Detected",
      "message": "Your heart rate has been elevated for 15 minutes. Consider resting.",
      "created_at": "2025-10-04T08:15:00Z",
      "read": false,
      "action_url": "/health/metrics?type=heart_rate"
    }
  ]
}
```

#### Mark Notification as Read

Marks a notification as read.

```http
PATCH /notifications/{notification_id}
Content-Type: application/json

{
  "read": true
}
```

## Webhooks

Cardivya supports webhooks for real-time event notifications. Configure webhook endpoints in your account settings.

### Supported Events

- `health.metric.created`: New health metric recorded
- `health.alert.triggered`: Health alert triggered
- `appointment.scheduled`: Appointment scheduled
- `appointment.cancelled`: Appointment cancelled
- `device.connected`: Device connected
- `device.disconnected`: Device disconnected

### Webhook Payload

```json
{
  "event": "health.alert.triggered",
  "timestamp": "2025-10-04T08:15:00Z",
  "data": {
    "alert_id": "alert_1234567890",
    "user_id": "usr_1234567890",
    "metric_type": "heart_rate",
    "severity": "high",
    "message": "Elevated heart rate detected"
  },
  "signature": "sha256=abc123..."
}
```

### Webhook Verification

Verify webhook authenticity using the signature header:

```python
import hmac
import hashlib

def verify_webhook(payload, signature, secret):
    expected_signature = hmac.new(
        secret.encode(),
        payload.encode(),
        hashlib.sha256
    ).hexdigest()
    return hmac.compare_digest(f"sha256={expected_signature}", signature)
```

## SDK and Libraries

Official SDKs are available for popular programming languages:

- **JavaScript/TypeScript**: `npm install @cardivya/sdk`
- **Python**: `pip install cardivya-sdk`
- **iOS**: CocoaPods and Swift Package Manager
- **Android**: Maven Central

### Example Usage (JavaScript)

```javascript
import { CardivyaClient } from '@cardivya/sdk';

const client = new CardivyaClient({
  accessToken: 'your_access_token'
});

// Get health metrics
const metrics = await client.health.getMetrics({
  type: 'heart_rate',
  startDate: '2025-10-01',
  endDate: '2025-10-04'
});

// Submit health data
await client.health.submitMetric({
  metricType: 'blood_pressure',
  timestamp: new Date(),
  values: { systolic: 120, diastolic: 80 }
});
```

## Best Practices

**Security**: Always use HTTPS for API requests. Store access tokens securely and never expose them in client-side code. Implement token refresh logic to handle expired tokens gracefully.

**Rate Limiting**: Implement exponential backoff when rate limits are exceeded. Cache responses when appropriate to reduce API calls.

**Error Handling**: Always check response status codes and handle errors appropriately. Use the `request_id` from error responses when contacting support.

**Data Privacy**: Only request the minimum necessary data. Comply with HIPAA regulations when handling PHI. Implement proper access controls in your application.

**Performance**: Use pagination for large datasets. Batch requests when possible to reduce API calls. Implement caching strategies for frequently accessed data.

## Support

For API support and questions:

- **Documentation**: https://docs.cardivya.com
- **Developer Portal**: https://developers.cardivya.com
- **Support Email**: api-support@cardivya.com
- **Status Page**: https://status.cardivya.com

---

This API documentation is regularly updated. Last updated: October 4, 2025.
