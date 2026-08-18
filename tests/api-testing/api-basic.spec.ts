import { test, expect } from '@playwright/test';

test.describe('API Testing - Basic Examples', () => {
  const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

  test('API: GET request - retrieve user', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users/1`);

    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user).toHaveProperty('id');
    expect(user.id).toBe(1);
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
  });

  test('API: GET request with query parameters', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`, {
      params: {
        id: 1
      }
    });

    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
  });

  test('API: POST request - create resource', async ({ request }) => {
    const response = await request.post(`${API_BASE_URL}/posts`, {
      data: {
        title: 'New Test Post',
        body: 'This is a test post',
        userId: 1
      }
    });

    expect(response.status()).toBe(201);
    const post = await response.json();
    expect(post.title).toBe('New Test Post');
    expect(post).toHaveProperty('id');
  });

  test('API: PUT request - update resource', async ({ request }) => {
    const response = await request.put(`${API_BASE_URL}/posts/1`, {
      data: {
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1,
        id: 1
      }
    });

    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post.title).toBe('Updated Title');
  });

  test('API: DELETE request - remove resource', async ({ request }) => {
    const response = await request.delete(`${API_BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);
  });

  test('API: Response headers validation', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users/1`);

    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()).toHaveProperty('connection');
  });

  test('API: Error handling - 404 Not Found', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users/99999`);

    expect(response.status()).toBe(404);
  });

  test('API: Batch requests', async ({ request }) => {
    const responses = await Promise.all([
      request.get(`${API_BASE_URL}/users/1`),
      request.get(`${API_BASE_URL}/users/2`),
      request.get(`${API_BASE_URL}/users/3`)
    ]);

    expect(responses).toHaveLength(3);
    responses.forEach(response => {
      expect(response.status()).toBe(200);
    });
  });
});
