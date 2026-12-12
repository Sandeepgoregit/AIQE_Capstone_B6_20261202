import { test, expect } from '@playwright/test';

// Verify that the saved authenticated session allows access to GitHub account settings.
test('opens GitHub account settings with the saved session', async ({ page }) => {
  await page.goto('/settings/profile');

  // A redirect to login would indicate that the saved authentication state is invalid.
  await expect(page).not.toHaveURL(/\/login/);
  await expect(page.getByRole('heading', { name: 'Public profile' })).toBeVisible();
});
