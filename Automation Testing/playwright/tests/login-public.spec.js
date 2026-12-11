// Smoke test publik GPX untuk dokumentasi Kelompok 8.
// Ini adalah source test, BUKAN hasil PASS/FAIL; hanya dua akses baca halaman publik.
const { test, expect } = require('@playwright/test');

test('Halaman Login GPX memuat form autentikasi', async ({ page }) => {
  await page.goto('/login', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Gudang Pembangunan Excellence')).toBeVisible();
  await expect(page.locator('input[type="password"]')).toBeVisible();
  await expect(page.locator('input[type="text"], input[type="email"], input:not([type])').first()).toBeVisible();
});

test('Dashboard tanpa sesi hanya menampilkan gerbang login', async ({ page }) => {
  // Context baru tiap test: tidak pernah mengirim kredensial atau melakukan mutasi.
  await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('input[type="password"]')).toBeVisible();
});
