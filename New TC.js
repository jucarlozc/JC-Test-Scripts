const { test, expect } = require('@playwright/test');

test.describe('Example Test Suite', () => {
  let page;

  test.beforeEach(async ({ browser }) => {
    // Create a new page for each test
    const context = await browser.newContext();
    page = await context.newPage();
  });

  test.afterEach(async ({ browser }) => {
    // Close the page after each test
    const contexts = browser.contexts();
    for (const context of contexts) {
      await context.close();
    }
  });

  test('should navigate to the website', async () => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example/);
  });

  test('should find and interact with elements', async () => {
    await page.goto('https://example.com');
    
    // Find element and click
    await page.click('a:has-text("Link")');
    
    // Check element visibility
    await expect(page.locator('text=Success')).toBeVisible();
  });

  test('should fill and submit form', async () => {
    await page.goto('https://example.com');
    
    // Fill form inputs
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Wait for navigation or element
    await page.waitForNavigation();
    await expect(page.locator('text=Welcome')).toBeVisible();
  });

  test('should verify text content', async () => {
    await page.goto('https://example.com');
    
    // Assert text content
    const heading = await page.locator('h1');
    await expect(heading).toContainText('Welcome');
  });
});
