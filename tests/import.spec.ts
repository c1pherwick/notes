import { test, expect } from "@playwright/test";
import path from "path";

const BASE = "http://localhost:3000";
const wait = (page: import("@playwright/test").Page, ms: number) => page.waitForTimeout(ms);

async function login(page: import("@playwright/test").Page) {
  await page.goto(`${BASE}/admin/login`);
  await page.waitForLoadState("networkidle");
  await page.locator('input[type="password"]').first().fill("admin123");
  await page.locator('button:has-text("Sign In")').click();
  await page.waitForTimeout(3000);
  if (page.url().includes("/login")) {
    await page.reload();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);
  }
}

async function navigateToMechanics(page: import("@playwright/test").Page) {
  await login(page);
  await wait(page, 2000);

  const class12 = page.locator('td a:has-text("Class 12")').first();
  if (await class12.isVisible({ timeout: 3000 }).catch(() => false)) {
    await class12.click();
    await wait(page, 2000);
  }
  const science = page.locator('td a:has-text("Science")').first();
  if (await science.isVisible({ timeout: 3000 }).catch(() => false)) {
    await science.click();
    await wait(page, 2000);
  }
  const physics = page.locator('td a:has-text("Physics")').first();
  if (await physics.isVisible({ timeout: 3000 }).catch(() => false)) {
    await physics.click();
    await wait(page, 2000);
  }
  const mechanics = page.locator('td a:has-text("Mechanics")').first();
  if (await mechanics.isVisible({ timeout: 3000 }).catch(() => false)) {
    await mechanics.click();
    await wait(page, 2000);
  }
}

// ═══════════════════════════════════════════════════
// TEST 1: Import MCQs from JSON
// ═══════════════════════════════════════════════════
test("IMPORT - JSON MCQs", async ({ page }) => {
  await navigateToMechanics(page);

  // Click MCQs tab (the tab pill, not the nav)
  await page.locator('button:has-text("MCQs")').first().click();
  await wait(page, 1000);

  const beforeCount = await page.locator("table tbody tr").count();
  console.log(`MCQs before: ${beforeCount}`);

  // Click Import button — use the outlined button with upload icon, NOT the tab
  const importBtn = page.locator('button.md-btn-outlined:has-text("Import")');
  await expect(importBtn).toBeVisible({ timeout: 5000 });
  await importBtn.click();
  await wait(page, 1500);

  // Dialog should open
  const dialog = page.locator('.md-dialog');
  await expect(dialog).toBeVisible({ timeout: 5000 });

  // Upload JSON file
  const fileInput = dialog.locator('input[type="file"]');
  await fileInput.setInputFiles(path.resolve("tests/fixtures/mcq-import.json"));
  await wait(page, 2000);

  // Verify preview
  await expect(dialog.locator('text=3 valid')).toBeVisible({ timeout: 5000 });
  await expect(dialog.locator('text=What is the SI unit of force?')).toBeVisible();
  console.log("✅ Preview: 3 valid questions");

  // Import
  await dialog.locator('button:has-text("Import 3")').click();
  await wait(page, 3000);

  // Verify success
  await expect(dialog.locator('text=Import Complete')).toBeVisible({ timeout: 10000 });
  await expect(dialog.locator('text=3 of 3 imported')).toBeVisible();
  console.log("✅ Import Complete: 3 of 3");

  await dialog.locator('button:has-text("Done")').click();
  await wait(page, 2000);

  const afterCount = await page.locator("table tbody tr").count();
  expect(afterCount).toBeGreaterThanOrEqual(beforeCount + 3);
  console.log(`✅ MCQs after: ${afterCount} (was ${beforeCount})`);
});

// ═══════════════════════════════════════════════════
// TEST 2: Import Important from CSV
// ═══════════════════════════════════════════════════
test("IMPORT - CSV Important", async ({ page }) => {
  await navigateToMechanics(page);

  // Click Important tab
  await page.locator('button:has-text("Important")').first().click();
  await wait(page, 1000);

  const beforeCount = await page.locator("table tbody tr").count();

  // Click Import
  const importBtn = page.locator('button.md-btn-outlined:has-text("Import")');
  await expect(importBtn).toBeVisible({ timeout: 5000 });
  await importBtn.click();
  await wait(page, 1500);

  const dialog = page.locator('.md-dialog');
  await expect(dialog).toBeVisible({ timeout: 5000 });

  // Upload CSV
  const fileInput = dialog.locator('input[type="file"]');
  await fileInput.setInputFiles(path.resolve("tests/fixtures/question-import.csv"));
  await wait(page, 2000);

  await expect(dialog.locator('text=3 valid')).toBeVisible({ timeout: 5000 });
  console.log("✅ CSV preview: 3 valid");

  // Check marks shown
  await expect(dialog.locator('text=Marks: 5').first()).toBeVisible();
  console.log("✅ Marks visible in preview");

  // Import
  await dialog.locator('button:has-text("Import 3")').click();
  await wait(page, 3000);

  await expect(dialog.locator('text=Import Complete')).toBeVisible({ timeout: 10000 });
  console.log("✅ CSV import complete");

  await dialog.locator('button:has-text("Done")').click();
  await wait(page, 2000);

  const afterCount = await page.locator("table tbody tr").count();
  expect(afterCount).toBeGreaterThanOrEqual(beforeCount + 3);
  console.log(`✅ Important after: ${afterCount} (was ${beforeCount})`);
});

// ═══════════════════════════════════════════════════
// TEST 3: Validation errors highlighted
// ═══════════════════════════════════════════════════
test("IMPORT - Validation errors", async ({ page }) => {
  await navigateToMechanics(page);

  await page.locator('button:has-text("MCQs")').first().click();
  await wait(page, 1000);

  const importBtn = page.locator('button.md-btn-outlined:has-text("Import")');
  await importBtn.click();
  await wait(page, 1500);

  const dialog = page.locator('.md-dialog');
  await expect(dialog).toBeVisible({ timeout: 5000 });

  // Inject bad JSON via file input
  const badJson = JSON.stringify([
    { prompt: "Good MCQ", kind: "mcq", answer: "A", options: [{ key: "A", text: "Yes" }, { key: "B", text: "No" }] },
    { prompt: "", kind: "mcq" },
    { kind: "mcq", answer: "A", options: [{ key: "A", text: "X" }] },
  ]);

  const fileInput = dialog.locator('input[type="file"]');
  await fileInput.evaluate((input: HTMLInputElement, json: string) => {
    const blob = new Blob([json], { type: "application/json" });
    const file = new File([blob], "bad.json", { type: "application/json" });
    const dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, badJson);
  await wait(page, 2000);

  // Should show 1 valid, 2 errors
  await expect(dialog.locator('text=1 valid')).toBeVisible({ timeout: 5000 });
  await expect(dialog.locator('text=2 errors')).toBeVisible();
  console.log("✅ Validation: 1 valid, 2 errors");

  // Error message for empty prompt
  await expect(dialog.locator('text=Missing question text').first()).toBeVisible();
  console.log("✅ Error: Missing question text");

  // Import button shows correct count
  await expect(dialog.locator('button:has-text("Import 1 Question (2 skipped)")')).toBeVisible();
  console.log("✅ Button: Import 1 Question (2 skipped)");

  await dialog.locator('button:has-text("Cancel")').click();
  await wait(page, 500);
});
