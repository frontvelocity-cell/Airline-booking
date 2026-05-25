const { test, expect } = require('@playwright/test');

test.describe('Homepage Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to homepage with increased timeout
    await page.goto('/', { waitUntil: 'networkidle', timeout: 60000 });
  });

  test('should load homepage successfully', async ({ page }) => {
    // Verify page title and URL
    await expect(page).toHaveURL('/');
    
    // Check main navigation elements are visible
    await expect(page.getByRole('link', { name: 'LOGO' })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Flights' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Destinations' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Deals' })).toBeVisible();
  });

  test('should display flight search form', async ({ page }) => {
    // Wait for form elements to be visible
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Verify trip type options
    await expect(page.getByLabel('Round Trip')).toBeVisible();
    await expect(page.getByLabel('One Way')).toBeVisible();
    
    // Verify form fields
    await expect(page.getByLabel('From')).toBeVisible();
    await expect(page.getByLabel('To')).toBeVisible();
    await expect(page.getByLabel('Departure Date')).toBeVisible();
    await expect(page.getByLabel('Return Date')).toBeVisible();
    await expect(page.getByLabel('Passenger count')).toBeVisible();
    await expect(page.getByLabel('Cabin class')).toBeVisible();
  });

  test('should allow flight search form interaction', async ({ page }) => {
    // Wait for form to be ready
    await page.waitForSelector('input[name="from"]', { timeout: 15000 });
    
    // Fill in search form
    await page.getByRole('textbox', { name: 'from' }).fill('New York');
    await page.getByRole('textbox', { name: 'to' }).fill('Los Angeles');
    
    // Select departure date (future date)
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    const dateString = futureDate.toISOString().split('T')[0];
    await page.getByRole('textbox', { name: 'departureDate' }).fill(dateString);
    
    // Select passengers and cabin class
    await page.getByRole('combobox', { name: 'passengers' }).selectOption('2');
    await page.getByRole('combobox', { name: 'cabinClass' }).selectOption('economy');
    
    // Verify search button is clickable
    const searchButton = page.getByRole('button', { name: 'Search Flights' }).first();
    await expect(searchButton).toBeEnabled();
  });

  test('should display footer links', async ({ page }) => {
    // Scroll to footer to ensure it's visible
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Wait for footer elements
    await page.waitForSelector('a:has-text("About Us")', { timeout: 10000 });
    
    // Verify footer links
    await expect(page.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Careers' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Terms of Service' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact Us' })).toBeVisible();
  });

  test('should display mobile app download buttons', async ({ page }) => {
    // Scroll to find app download buttons
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Wait and verify app store buttons
    await expect(page.getByRole('button', { name: /App Store/ })).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /Google Play/ })).toBeVisible();
  });
});