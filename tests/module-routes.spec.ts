import { test, expect } from '@playwright/test';

test.describe('Module Routes', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to home and authenticate
    await page.goto('/');
    await page.fill('[data-testid="weather-search"]', 'TLGT Operations');
    await page.waitForSelector('[data-testid="auth-modal"]');
    await page.fill('[data-testid="auth-username"]', 'admin@tlgt.com');
    await page.fill('[data-testid="auth-password"]', 'admin123');
    await page.click('[data-testid="auth-submit"]');
    await page.waitForSelector('[data-testid="command-center"]');
  });

  test('should render executive dashboard', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Executive Dashboard');
    await expect(page.locator('[data-testid="kpi-cards"]')).toBeVisible();
  });

  test('should render quantum overview', async ({ page }) => {
    await page.click('[data-testid="nav-quantum"]');
    await expect(page.locator('h1')).toContainText('Quantum Computing Overview');
    await expect(page.locator('[data-testid="quantum-metrics"]')).toBeVisible();
  });

  test('should render onlyfans overview', async ({ page }) => {
    await page.click('[data-testid="nav-onlyfans"]');
    await expect(page.locator('h1')).toContainText('OnlyFans Platform Overview');
    await expect(page.locator('[data-testid="creator-metrics"]')).toBeVisible();
  });

  test('should render crypto overview', async ({ page }) => {
    await page.click('[data-testid="nav-crypto"]');
    await expect(page.locator('h1')).toContainText('Cryptocurrency Overview');
    await expect(page.locator('[data-testid="crypto-charts"]')).toBeVisible();
  });

  test('should render ecommerce overview', async ({ page }) => {
    await page.click('[data-testid="nav-ecommerce"]');
    await expect(page.locator('h1')).toContainText('E-commerce Overview');
    await expect(page.locator('[data-testid="sales-metrics"]')).toBeVisible();
  });

  test('should render observability overview', async ({ page }) => {
    await page.click('[data-testid="nav-observability"]');
    await expect(page.locator('h1')).toContainText('Observability Overview');
    await expect(page.locator('[data-testid="system-metrics"]')).toBeVisible();
  });

  test('should render infrastructure overview', async ({ page }) => {
    await page.click('[data-testid="nav-infrastructure"]');
    await expect(page.locator('h1')).toContainText('Infrastructure Overview');
    await expect(page.locator('[data-testid="server-clusters"]')).toBeVisible();
  });

  test('should render compliance overview', async ({ page }) => {
    await page.click('[data-testid="nav-compliance"]');
    await expect(page.locator('h1')).toContainText('Compliance Overview');
    await expect(page.locator('[data-testid="compliance-score"]')).toBeVisible();
  });

  test('should render settings', async ({ page }) => {
    await page.click('[data-testid="nav-settings"]');
    await expect(page.locator('h1')).toContainText('Settings');
    await expect(page.locator('[data-testid="settings-tabs"]')).toBeVisible();
  });

  test('should render command global', async ({ page }) => {
    await page.click('[data-testid="nav-command"]');
    await expect(page.locator('h1')).toContainText('Global Command Center');
    await expect(page.locator('[data-testid="command-palette"]')).toBeVisible();
  });
});