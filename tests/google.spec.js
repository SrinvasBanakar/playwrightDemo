const { test, expect } = require('@playwright/test');

test('Navigate to Google and verify page title', async ({ page }) => {
  // Navigate to Google
  await page.goto('https://www.google.com', { waitUntil: 'networkidle' });

  // Get and verify the page title
  const pageTitle = await page.title();
  console.log('Page Title:', pageTitle);
  expect(pageTitle).toBe('Google');

  // Verify the search box is present and visible
  const searchBox = page.locator('[aria-label="Search"]');
  await expect(searchBox).toBeVisible({ timeout: 15000 });
  console.log('Search box is visible');

  // Verify Google Search button is visible
  const searchButton = page.getByRole('button', { name: 'Google Search' });
  await expect(searchButton).toBeVisible({ timeout: 15000 });
  console.log('Google Search button is visible');

  console.log('Test passed successfully!');
});
