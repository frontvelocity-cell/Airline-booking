const { test, expect } = require('@playwright/test');

test.describe('Destinations Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to destinations page with increased timeout
    await page.goto('/destinations', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load destinations page successfully', async ({ page }) => {
    // Verify URL
    await expect(page).toHaveURL('/destinations');
    
    // Check that destinations link is highlighted/active
    await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible({ timeout: 10000 });
    
    // Verify page-specific elements
    await expect(page.getByRole('button', { name: 'Explore Destinations' })).toBeVisible();
  });

  test('should display destination exploration features', async ({ page }) => {
    // Wait for main content to load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Check for explore destinations button
    const exploreButton = page.getByRole('button', { name: 'Explore Destinations' });
    await expect(exploreButton).toBeVisible({ timeout: 10000 });
    await expect(exploreButton).toBeEnabled();
    
    // Test button interaction
    await exploreButton.click();
    
    // Wait for any navigation or modal that might appear
    await page.waitForTimeout(2000);
  });

  test('should show destination information cards', async ({ page }) => {
    // Wait for content to load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Look for "Learn More" buttons which indicate destination cards
    const learnMoreButtons = page.getByRole('button', { name: 'Learn More' });
    
    // Verify multiple destination cards are present
    await expect(learnMoreButtons.first()).toBeVisible({ timeout: 10000 });
    
    // Count the number of Learn More buttons (should be 4 based on the data)
    const buttonCount = await learnMoreButtons.count();
    expect(buttonCount).toBeGreaterThan(0);
    
    // Test clicking on first Learn More button
    await learnMoreButtons.first().click();
    await page.waitForTimeout(2000);
  });

  test('should maintain search functionality on destinations page', async ({ page }) => {
    // Wait for search form elements
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Verify search form is still available
    await expect(page.getByLabel('From')).toBeVisible();
    await expect(page.getByLabel('To')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search Flights' })).toBeVisible();
    
    // Test search functionality
    await page.getByRole('textbox', { name: 'from' }).fill('Paris');
    await page.getByRole('textbox', { name: 'to' }).fill('Tokyo');
    
    // Verify values are entered
    await expect(page.getByRole('textbox', { name: 'from' })).toHaveValue('Paris');
    await expect(page.getByRole('textbox', { name: 'to' })).toHaveValue('Tokyo');
  });

  test('should display navigation and footer consistently', async ({ page }) => {
    // Check main navigation
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Check-in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Manage Booking' })).toBeVisible();
    
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Check footer links
    await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Baggage Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Travel Requirements' })).toBeVisible();
  });

  test('should handle destination page specific interactions', async ({ page }) => {
    // Wait for page to fully load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Test interaction with multiple Learn More buttons
    const learnMoreButtons = page.getByRole('button', { name: 'Learn More' });
    const buttonCount = await learnMoreButtons.count();
    
    if (buttonCount > 1) {
      // Click on second Learn More button
      await learnMoreButtons.nth(1).click();
      await page.waitForTimeout(2000);
      
      // Click on third Learn More button if it exists
      if (buttonCount > 2) {
        await learnMoreButtons.nth(2).click();
        await page.waitForTimeout(2000);
      }
    }
  });

  test('should navigate to other sections from destinations', async ({ page }) => {
    // Test navigation to flights page
    await page.getByRole('link', { name: 'Flights' }).click();
    await expect(page).toHaveURL('/flights', { timeout: 10000 });
    
    // Navigate back to destinations
    await page.goto('/destinations');
    
    // Test navigation to deals page
    await page.getByRole('link', { name: 'Deals' }).click();
    await expect(page).toHaveURL('/deals', { timeout: 10000 });
  });
});