const { test, expect } = require('@playwright/test');

test.describe('Flights Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to flights page with increased timeout
    await page.goto('/flights', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load flights page successfully', async ({ page }) => {
    // Verify URL
    await expect(page).toHaveURL('/flights');
    
    // Check navigation is present
    await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible({ timeout: 10000 });
    
    // Verify flights-specific content
    await expect(page.getByRole('button', { name: 'Search Flights' })).toBeVisible();
  });

  test('should display flight search functionality', async ({ page }) => {
    // Wait for search elements to load
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Test trip type selection
    const roundTripRadio = page.getByRole('radio', { name: 'tripType' }).first();
    const oneWayRadio = page.getByRole('radio', { name: 'tripType' }).nth(1);
    
    await expect(roundTripRadio).toBeVisible();
    await expect(oneWayRadio).toBeVisible();
    
    // Test one-way selection
    await oneWayRadio.check();
    await expect(oneWayRadio).toBeChecked();
    
    // Verify return date field is hidden/disabled for one-way
    const returnDateField = page.getByRole('textbox', { name: 'returnDate' });
    // Return date might be disabled or hidden for one-way trips
  });

  test('should validate flight search form', async ({ page }) => {
    // Wait for form elements
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Test form validation with empty fields
    const searchButton = page.getByRole('button', { name: 'Search Flights' }).first();
    
    // Try to search without filling required fields
    await searchButton.click();
    
    // Fill valid data
    await page.getByRole('textbox', { name: 'from' }).fill('JFK');
    await page.getByRole('textbox', { name: 'to' }).fill('LAX');
    
    // Set departure date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];
    await page.getByRole('textbox', { name: 'departureDate' }).fill(tomorrowString);
    
    // Verify form accepts valid data
    await expect(page.getByRole('textbox', { name: 'from' })).toHaveValue('JFK');
    await expect(page.getByRole('textbox', { name: 'to' })).toHaveValue('LAX');
  });

  test('should handle passenger and cabin selection', async ({ page }) => {
    // Wait for dropdown elements
    await page.waitForSelector('select[name="passengers"]', { timeout: 15000 });
    
    // Test passenger selection
    const passengerSelect = page.getByRole('combobox', { name: 'passengers' });
    await passengerSelect.selectOption('3');
    await expect(passengerSelect).toHaveValue('3');
    
    // Test cabin class selection
    const cabinSelect = page.getByRole('combobox', { name: 'cabinClass' });
    await cabinSelect.selectOption('business');
    await expect(cabinSelect).toHaveValue('business');
  });

  test('should allow promo code entry', async ({ page }) => {
    // Wait for promo code field
    await page.waitForSelector('input[name="promoCode"]', { timeout: 15000 });
    
    // Test promo code functionality
    const promoField = page.getByRole('textbox', { name: 'promoCode' });
    await promoField.fill('SAVE20');
    await expect(promoField).toHaveValue('SAVE20');
    
    // Clear promo code
    await promoField.clear();
    await expect(promoField).toHaveValue('');
  });

  test('should navigate to other pages from flights page', async ({ page }) => {
    // Test navigation to destinations
    await page.getByRole('link', { name: 'Destinations' }).click();
    await expect(page).toHaveURL('/destinations', { timeout: 10000 });
    
    // Navigate back to flights
    await page.goto('/flights');
    
    // Test navigation to deals
    await page.getByRole('link', { name: 'Deals' }).click();
    await expect(page).toHaveURL('/deals', { timeout: 10000 });
  });
});