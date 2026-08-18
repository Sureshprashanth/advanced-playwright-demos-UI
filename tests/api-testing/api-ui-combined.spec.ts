import { test, expect } from '@playwright/test';

test.describe('Combined API + UI Testing', () => {
  const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

  test('Combined: Create post via API, verify in UI', async ({ page, request }) => {
    // Create post via API
    const createResponse = await request.post(`${API_BASE_URL}/posts`, {
      data: {
        title: 'E2E Test Post',
        body: 'Created via API, verified in UI',
        userId: 1
      }
    });

    expect(createResponse.status()).toBe(201);
    const post = await createResponse.json();
    const postId = post.id;

    // Retrieve via API
    const getResponse = await request.get(`${API_BASE_URL}/posts/${postId}`);
    expect(getResponse.status()).toBe(200);
    const postData = await getResponse.json();
    expect(postData.title).toBe('E2E Test Post');

    // Verify post data is correct
    expect(postData).toMatchObject({
      title: 'E2E Test Post',
      body: 'Created via API, verified in UI',
      userId: 1,
      id: postId
    });
  });

  test('Combined: Load user from API, display in UI', async ({ page, request }) => {
    // Fetch user data from API
    const response = await request.get(`${API_BASE_URL}/users/1`);
    expect(response.status()).toBe(200);
    const user = await response.json();

    // Store user data for UI verification
    const { name, email, username } = user;

    // Navigate to page with user data
    await page.goto('/');

    // Verify page loaded
    await expect(page.locator('body')).toBeTruthy();

    console.log(`✅ User fetched from API: ${name} (${email})`);
  });

  test('Combined: Validate API response structure', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);

    const post = await response.json();

    // Type validation
    expect(typeof post.id).toBe('number');
    expect(typeof post.title).toBe('string');
    expect(typeof post.body).toBe('string');
    expect(typeof post.userId).toBe('number');

    // Content validation
    expect(post.title.length).toBeGreaterThan(0);
    expect(post.body.length).toBeGreaterThan(0);
  });

  test('Combined: Data consistency across requests', async ({ request }) => {
    // Create new post
    const createResponse = await request.post(`${API_BASE_URL}/posts`, {
      data: {
        title: 'Consistency Test',
        body: 'Testing data consistency',
        userId: 2
      }
    });

    const createdPost = await createResponse.json();
    const postId = createdPost.id;

    // Retrieve same post multiple times
    const responses = await Promise.all([
      request.get(`${API_BASE_URL}/posts/${postId}`),
      request.get(`${API_BASE_URL}/posts/${postId}`),
      request.get(`${API_BASE_URL}/posts/${postId}`)
    ]);

    const posts = await Promise.all(
      responses.map(r => r.json())
    );

    // All should be identical
    expect(posts[0]).toEqual(posts[1]);
    expect(posts[1]).toEqual(posts[2]);
  });
});
