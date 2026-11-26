const { test, expect } = require('@playwright/test');

test('Baseline Bus Booking - Rigid Sleep & Brittle Selectors', async ({ page }) => {
  const latency = Number(process.env.SIMULATED_LATENCY || 1200);
  await page.route('**/api/**', async (route) => {
    await new Promise((r) => setTimeout(r, latency));
    await route.continue();
  });

  await page.goto('http://localhost:3000');
  await page.click('#search-btn-91a');
  // Fails whenever network latency exceeds 400ms
  await page.waitForTimeout(400);
  await page.locator('.select-bus-cls').first().click();
  await page.locator('.seat').first().click();
  await page.fill('#passenger-name', 'Akshitha');
  await page.click('#book-btn-44z');
  await page.waitForTimeout(400);
  const pnrText = await page.locator('#ticket-section p').textContent();
  expect(pnrText).toContain('PNR:');
});
