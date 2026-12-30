import type { Page, Route } from '@playwright/test';

export const mockSubscriptionApi = async (page: Page, responseBody: Record<string, unknown>) => {
  await page.route('**/api/verifyLogin', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(responseBody)
    });
  });
};

export const clearRouteMocks = async (page: Page) => {
  await page.unroute('**/api/verifyLogin');
};
