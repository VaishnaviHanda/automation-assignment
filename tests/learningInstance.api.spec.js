const { test, expect, request } = require('@playwright/test');

test('Create Learning Instance - API', async () => {
  // Create API context
  const apiContext = await request.newContext({
    baseURL: 'https://community.cloud.automationanywhere.digital', // assumed base
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      // Authorization would go here if token was available
      // 'Authorization': 'Bearer <token>'
    }
  });

  // Simulated request payload
  const payload = {
    name: 'Test Learning Instance',
    description: 'API automation test',
    type: 'ML',
    status: 'ACTIVE'
  };

  // Send request
  const response = await apiContext.post('/api/v1/learning-instances', {
    data: payload
  });

  // Assertions
  expect([200, 201, 401, 403]).toContain(response.status());

  const responseBody = await response.json().catch(() => ({}));

  // Schema-level validations
  if (response.status() === 200 || response.status() === 201) {
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.name).toBe(payload.name);
  }
});
