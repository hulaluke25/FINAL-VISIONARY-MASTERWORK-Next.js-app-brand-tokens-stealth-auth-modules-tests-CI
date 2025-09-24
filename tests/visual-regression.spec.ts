import { test, expect } from '@playwright/test';

test.describe('Visual Regression Tests', () => {
  test('executive dashboard visual regression', async ({ page }) => {
    await page.goto('/');
    
    // Trigger authentication (simulate login)
    await page.fill('[data-testid="weather-search"]', 'TLGT Operations');
    await page.waitForSelector('[data-testid="auth-modal"]');
    
    // Fill in credentials (this would be mocked in real tests)
    await page.fill('[data-testid="auth-username"]', 'admin@tlgt.com');
    await page.fill('[data-testid="auth-password"]', 'admin123');
    await page.click('[data-testid="auth-submit"]');
    
    // Wait for command center to load
    await page.waitForSelector('[data-testid="command-center"]');
    
    // Take screenshot of executive dashboard
    await expect(page).toHaveScreenshot('executive-dashboard.png', {
      fullPage: true,
      threshold: 0.1
    });
  });

  test('weather app visual regression', async ({ page }) => {
    await page.goto('/');
    
    // Wait for weather app to load
    await expect(page.locator('[data-testid="weather-app"]')).toBeVisible();
    
    // Take screenshot of weather app
    await expect(page).toHaveScreenshot('weather-app.png', {
      fullPage: true,
      threshold: 0.1
    });
  });

  test('auth modal visual regression', async ({ page }) => {
    await page.goto('/');
    
    // Trigger auth modal
    await page.fill('[data-testid="weather-search"]', 'TLGT Operations');
    await page.waitForSelector('[data-testid="auth-modal"]');
    
    // Take screenshot of auth modal
    await expect(page.locator('[data-testid="auth-modal"]')).toHaveScreenshot('auth-modal.png', {
      threshold: 0.1
    });
  });
});