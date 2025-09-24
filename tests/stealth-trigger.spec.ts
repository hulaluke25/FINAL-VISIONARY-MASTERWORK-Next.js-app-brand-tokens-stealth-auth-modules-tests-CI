import { test, expect } from '@playwright/test';

test.describe('Stealth Authentication Trigger', () => {
  test('should open auth modal when searching "TLGT Operations"', async ({ page }) => {
    await page.goto('/');
    
    // Wait for weather app to load
    await expect(page.locator('[data-testid="weather-search"]')).toBeVisible();
    
    // Type the stealth trigger phrase
    await page.fill('[data-testid="weather-search"]', 'TLGT Operations');
    
    // Wait for auth modal to appear
    await expect(page.locator('[data-testid="auth-modal"]')).toBeVisible();
    
    // Check that the modal contains the expected elements
    await expect(page.locator('[data-testid="auth-modal"] h2')).toContainText('Authentication Required');
    await expect(page.locator('[data-testid="auth-modal"] input[type="password"]')).toBeVisible();
  });

  test('should not open auth modal for regular city search', async ({ page }) => {
    await page.goto('/');
    
    // Wait for weather app to load
    await expect(page.locator('[data-testid="weather-search"]')).toBeVisible();
    
    // Type a regular city name
    await page.fill('[data-testid="weather-search"]', 'New York');
    
    // Wait a bit to ensure no modal appears
    await page.waitForTimeout(1000);
    
    // Auth modal should not be visible
    await expect(page.locator('[data-testid="auth-modal"]')).not.toBeVisible();
  });

  test('should handle fuzzy matching for stealth triggers', async ({ page }) => {
    await page.goto('/');
    
    // Test variations of the stealth trigger
    const variations = [
      'TLGT Operations Center',
      'TLGT Command Center',
      'TLGT MCC',
      'TLGT Mission Control'
    ];
    
    for (const variation of variations) {
      await page.fill('[data-testid="weather-search"]', variation);
      await page.waitForTimeout(500);
      
      // Should open auth modal for all variations
      await expect(page.locator('[data-testid="auth-modal"]')).toBeVisible();
      
      // Close modal and try next variation
      await page.click('[data-testid="auth-modal-close"]');
      await page.waitForTimeout(500);
    }
  });
});