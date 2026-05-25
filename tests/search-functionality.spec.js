const { test, expect } = require('@playwright/test');

test.describe('Flight Search Functionality Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should perform comprehensive flight search across pages', async ({ page }) => {
    const pages = ['/', '/flights', '/destinations', '/deals'];
    
    for (const pagePath of pages) {
      await page.goto(pagePath, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Wait for search form to be ready
      await page.waitForSelector('input[name="from"]', { timeout: 15000 });
      
      // Clear any existing values
      await page.getByRole('textbox', { name: 'from' }).clear();
      await page.getByRole('textbox', { name: 'to' }).clear();
      
      // Fill search form
      await page.getByRole('textbox', { name: 'from' }).fill('London');
      await page.getByRole('textbox', { name: 'to' }).fill('Paris');
      
      // Set future dates
      const departDate = new Date();
      departDate.setDate(departDate.getDate() + 14);
      await page.getByRole('textbox', { name: 'departureDate' }).fill(departDate.toISOString().split('T')[0]);
      
      const returnDate = new Date();
      returnDate.setDate(returnDate.getDate() + 21);
      await page.getByRole('textbox', { name: 'returnDate' }).fill(returnDate.toISOString().split('T')[0]);
      
      // Verify form is filled correctly
      await expect(page.getByRole('textbox', { name: 'from' })).toHaveValue('London');
      await expect(page.getByRole('textbox', { name: 'to' })).toHaveValue('Paris');
      
      // Verify search button is enabled
      await expect(page.getByRole('button', { name: 'Search Flights' }).first()).toBeEnabled();
    }
  });

  test('should handle different trip types correctly', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Test Round Trip
    const roundTripRadio = page.getByRole('radio', { name: 'tripType' }).first();
    await roundTripRadio.check();
    await expect(roundTripRadio).toBeChecked();
    
    // Verify return date is enabled for round trip
    const returnDateField = page.getByRole('textbox', { name: 'returnDate' });
    await expect(returnDateField).toBeVisible();
    
    // Test One Way
    const oneWayRadio = page.getByRole('radio', { name: 'tripType' }).nth(1);
    await oneWayRadio.check();
    await expect(oneWayRadio).toBeChecked();
    
    // Fill basic trip information
    await page.getByRole('textbox', { name: 'from' }).fill('NYC');
    await page.getByRole('textbox', { name: 'to' }).fill('LA');
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await page.getByRole('textbox', { name: 'departureDate' }).fill(tomorrow.toISOString().split('T')[0]);
  });

  test('should validate passenger and cabin selections', async ({ page }) => {
    await page.waitForSelector('select[name="passengers"]', { timeout: 15000 });
    
    // Test different passenger counts
    const passengerSelect = page.getByRole('combobox', { name: 'passengers' });
    
    await passengerSelect.selectOption('1');
    await expect(passengerSelect).toHaveValue('1');
    
    await passengerSelect.selectOption('4');
    await expect(passengerSelect).toHaveValue('4');
    
    // Test cabin class selections
    const cabinSelect = page.getByRole('combobox', { name: 'cabinClass' });
    
    await cabinSelect.selectOption('economy');
    await expect(cabinSelect).toHaveValue('economy');
    
    await cabinSelect.selectOption('business');
    await expect(cabinSelect).toHaveValue('business');
    
    if (await cabinSelect.locator('option[value="first"]').count() > 0) {
      await cabinSelect.selectOption('first');
      await expect(cabinSelect).toHaveValue('first');
    }
  });

  test('should handle promo code functionality', async ({ page }) => {
    await page.waitForSelector('input[name="promoCode"]', { timeout: 15000 });
    
    const promoField = page.getByRole('textbox', { name: 'promoCode' });
    
    // Test various promo codes
    const promoCodes = ['SAVE10', 'WELCOME', 'EARLY2024', ''];
    
    for (const code of promoCodes) {
      await promoField.clear();
      await promoField.fill(code);
      await expect(promoField).toHaveValue(code);
    }
  });

  test('should validate date inputs and constraints', async ({ page }) => {
    await page.waitForSelector('input[name="departureDate"]', { timeout: 15000 });
    
    // Test past date (should be handled gracefully)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    await page.getByRole('textbox', { name: 'departureDate' }).fill(yesterday.toISOString().split('T')[0]);
    
    // Test valid future date
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    await page.getByRole('textbox', { name: 'departureDate' }).fill(futureDate.toISOString().split('T')[0]);
    
    // Test return date after departure date
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 37);
    await page.getByRole('textbox', { name: 'returnDate' }).fill(returnDate.toISOString().split('T')[0]);
    
    // Verify dates are set correctly
    await expect(page.getByRole('textbox', { name: 'departureDate' })).toHaveValue(futureDate.toISOString().split('T')[0]);
    await expect(page.getByRole('textbox', { name: 'returnDate' })).toHaveValue(returnDate.toISOString().split('T')[0]);
  });

  test('should perform end-to-end search flow', async ({ page }) => {
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Complete search form
    await page.getByRole('textbox', { name: 'from' }).fill('San Francisco');
    await page.getByRole('textbox', { name: 'to' }).fill('Tokyo');
    
    // Set dates
    const departDate = new Date();
    departDate.setDate(departDate.getDate() + 60);
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 75);
    
    await page.getByRole('textbox', { name: 'departureDate' }).fill(departDate.toISOString().split('T')[0]);
    await page.getByRole('textbox', { name: 'returnDate' }).fill(returnDate.toISOString().split('T')[0]);
    
    // Set passenger and cabin
    await page.getByRole('combobox', { name: 'passengers' }).selectOption('2');
    await page.getByRole('combobox', { name: 'cabinClass' }).selectOption('premium');
    
    // Add promo code
    await page.getByRole('textbox', { name: 'promoCode' }).fill('PREMIUM20');
    
    // Perform search
    const searchButton = page.getByRole('button', { name: 'Search Flights' }).first();
    await expect(searchButton).toBeEnabled();
    await searchButton.click();
    
    // Wait for potential navigation or results
    await page.waitForTimeout(3000);
  });
});