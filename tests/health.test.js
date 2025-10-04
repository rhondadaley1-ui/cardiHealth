/**
 * Health Check Tests
 * 
 * Tests for the health check endpoint
 */

const request = require('supertest');
const app = require('../src/index');

describe('Health Check Endpoint', () => {
  it('should return 200 status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    expect(response.body).toHaveProperty('status', 'healthy');
    expect(response.body).toHaveProperty('timestamp');
    expect(response.body).toHaveProperty('service', 'cardivya-api');
  });

  it('should return current timestamp', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    const timestamp = new Date(response.body.timestamp);
    expect(timestamp).toBeInstanceOf(Date);
    expect(timestamp.getTime()).toBeLessThanOrEqual(Date.now());
  });
});

describe('Root Endpoint', () => {
  it('should return welcome message', async () => {
    const response = await request(app)
      .get('/')
      .expect(200);
    
    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toContain('Cardivya');
  });
});

describe('404 Handler', () => {
  it('should return 404 for unknown endpoints', async () => {
    const response = await request(app)
      .get('/unknown-endpoint')
      .expect(404);
    
    expect(response.body).toHaveProperty('error');
    expect(response.body.error.status).toBe(404);
  });
});
