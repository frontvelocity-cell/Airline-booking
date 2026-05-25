const { test, expect } = require('@playwright/test');

test.describe('Cross-Page Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Start from homepage
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should navigate between all main pages', async ({ page }) => {
    // Start at homepage
    await expect(page).toHaveURL('/');
    
    // Navigate to Flights
    await page.getByRole('link', { name: 'Flights' }).click();
    await expect(page).toHaveURL('/flights', { timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
    
    // Navigate to Destinations
    await page.getByRole('link', { name: 'Destinations' }).click();
    await expect(page).toHaveURL('/destinations', { timeout: 10000 });
    await expect(page.getByRole('button', { name: 'Explore Destinations' })).toBeVisible();
    
    // Navigate to Deals
    await page.getByRole('link', { name: 'Deals' }).click();
    await expect(page).toHaveURL('/deals', { timeout: 10000 });
    
    // Return to homepage via logo
    await page.getByRole('link', { name: 'LOGO' }).click();
    await expect(page).toHaveURL('/', { timeout: 10000 });
  });

  test('should maintain consistent header across all pages', async ({ page }) => {
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Verify consistent header elements
      await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 10000 });
      await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Check-in' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Manage Booking' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Loyalty Program' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Help' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Sign In' })).toBeVisible();
    }
  });

  test('should maintain consistent footer across all pages', async ({ page }) => {
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Scroll to footer
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      
      // Verify consistent footer elements
      await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible({ timeout: 10000 });
      await expect(page.getByRole('link', { name: 'Careers' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Contact Us' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible();
    }
  });

  test('should handle user authentication links', async ({ page }) => {
    // Test Sign In link presence across pages
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      const signInLink = page.getByRole('link', { name: 'Sign In' });
      await expect(signInLink).toBeVisible({ timeout: 10000 });
      await expect(signInLink).toBeEnabled();
    }
  });

  test('should handle booking management links', async ({ page }) => {
    // Test booking-related navigation
    await expect(page.getByRole('link', { name: 'Check-in' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Manage Booking' })).toBeVisible();
    
    // These might navigate to external systems or show modals
    // We'll just verify they're clickable
    const checkInLink = page.getByRole('link', { name: 'Check-in' });
    const manageBookingLink = page.getByRole('link', { name: 'Manage Booking' });
    
    await expect(checkInLink).toBeEnabled();
    await expect(manageBookingLink).toBeEnabled();
  });

  test('should handle help and support navigation', async ({ page }) => {
    // Test help-related links
    await expect(page.getByRole('link', { name: 'Help' })).toBeVisible({ timeout: 10000 });
    
    // Scroll to footer for additional help links
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(page.getByRole('link', { name: 'Help Center' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Contact Us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Feedback' })).toBeVisible();
  });

  test('should handle mobile app promotion consistently', async ({ page }) => {
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Scroll to find mobile app buttons
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      
      // Verify mobile app download buttons
      await expect(page.getByRole('button', { name: /App Store/ })).toBeVisible({ timeout: 10000 });
      await expect(page.getByRole('button', { name: /Google Play/ })).toBeVisible();
    }
  });
});