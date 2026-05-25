const { test, expect } = require('@playwright/test');

test.describe('Deals Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to deals page with increased timeout
    await page.goto('/deals', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load deals page successfully', async ({ page }) => {
    // Verify URL
    await expect(page).toHaveURL('/deals');
    
    // Check that deals navigation is present
    await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible({ timeout: 10000 });
    
    // Verify page loads without errors
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible();
  });

  test('should display deal-specific content and interactions', async ({ page }) => {
    // Wait for page content to load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Look for Learn More buttons which likely represent deal cards
    const learnMoreButtons = page.getByRole('button', { name: 'Learn More' });
    
    // Verify deal cards are present
    await expect(learnMoreButtons.first()).toBeVisible({ timeout: 10000 });
    
    // Test interaction with deal cards
    const buttonCount = await learnMoreButtons.count();
    expect(buttonCount).toBeGreaterThan(0);
    
    // Click on first deal
    await learnMoreButtons.first().click();
    await page.waitForTimeout(2000);
  });

  test('should maintain flight search functionality', async ({ page }) => {
    // Wait for search form
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Verify search elements are present on deals page
    await expect(page.getByLabel('From')).toBeVisible();
    await expect(page.getByLabel('To')).toBeVisible();
    await expect(page.getByLabel('Departure Date')).toBeVisible();
    
    // Test search form with deal-specific context
    await page.getByRole('textbox', { name: 'from' }).fill('Miami');
    await page.getByRole('textbox', { name: 'to' }).fill('Cancun');
    
    // Add promo code (relevant for deals page)
    await page.getByRole('textbox', { name: 'promoCode' }).fill('DEAL50');
    
    // Verify inputs
    await expect(page.getByRole('textbox', { name: 'from' })).toHaveValue('Miami');
    await expect(page.getByRole('textbox', { name: 'to' })).toHaveValue('Cancun');
    await expect(page.getByRole('textbox', { name: 'promoCode' })).toHaveValue('DEAL50');
  });

  test('should handle deal exploration and booking flow', async ({ page }) => {
    // Wait for content to load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Test multiple deal interactions
    const learnMoreButtons = page.getByRole('button', { name: 'Learn More' });
    const buttonCount = await learnMoreButtons.count();
    
    // Interact with different deals
    for (let i = 0; i < Math.min(buttonCount, 3); i++) {
      await learnMoreButtons.nth(i).click();
      await page.waitForTimeout(1500);
    }
    
    // Test search flights button in context of deals
    const searchButton = page.getByRole('button', { name: 'Search Flights' }).first();
    await expect(searchButton).toBeVisible();
    await expect(searchButton).toBeEnabled();
  });

  test('should display promotional content and offers', async ({ page }) => {
    // Wait for page to fully load
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Check for promotional elements
    await expect(page.getByRole('button', { name: 'Explore Destinations' })).toBeVisible({ timeout: 10000 });
    
    // Verify newsletter subscription (common on deals pages)
    await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible();
    
    // Test explore destinations from deals context
    await page.getByRole('button', { name: 'Explore Destinations' }).click();
    await page.waitForTimeout(2000);
  });

  test('should validate trip planning with deals', async ({ page }) => {
    // Wait for form elements
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Test round trip booking for deals
    await page.getByRole('radio', { name: 'tripType' }).first().check();
    await expect(page.getByRole('radio', { name: 'tripType' }).first()).toBeChecked();
    
    // Fill trip details
    await page.getByRole('textbox', { name: 'from' }).fill('Boston');
    await page.getByRole('textbox', { name: 'to' }).fill('Barcelona');
    
    // Set dates for deal booking
    const departureDate = new Date();
    departureDate.setDate(departureDate.getDate() + 45);
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 52);
    
    await page.getByRole('textbox', { name: 'departureDate' }).fill(departureDate.toISOString().split('T')[0]);
    await page.getByRole('textbox', { name: 'returnDate' }).fill(returnDate.toISOString().split('T')[0]);
    
    // Select premium options (common for deals)
    await page.getByRole('combobox', { name: 'passengers' }).selectOption('2');
    await page.getByRole('combobox', { name: 'cabinClass' }).selectOption('premium');
    
    // Add promotional code
    await page.getByRole('textbox', { name: 'promoCode' }).fill('EARLYBIRD');
  });

  test('should maintain consistent navigation and footer', async ({ page }) => {
    // Check main navigation elements
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Check-in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Manage Booking' })).toBeVisible();
    
    // Test navigation to other pages
    await page.getByRole('link', { name: 'Flights' }).click();
    await expect(page).toHaveURL('/flights', { timeout: 10000 });
    
    // Return to deals page
    await page.goto('/deals');
    
    // Scroll to footer and verify links
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(page.getByRole('link', { name: 'Help Center' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
  });
});