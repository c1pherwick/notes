import { test, expect } from "@playwright/test";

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

// ═══════════════════════════════════════════════════
// TEST 1: Reorder persists after page refresh
// ═══════════════════════════════════════════════════
test("REORDER persists after refresh", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  const rows = page.locator("table tbody tr");
  const count = await rows.count();
  expect(count).toBeGreaterThan(1);

  // Get ALL class names in current order
  const getOrder = async () => {
    const n: string[] = [];
    const c = await rows.count();
    for (let i = 0; i < c; i++) {
      n.push((await rows.nth(i).locator("td").nth(1).textContent())?.trim() || "");
    }
    return n;
  };

  const before = await getOrder();
  console.log("Before:", before);

  // Find last row that has an up arrow (pos > 0) — click up to swap it
  for (let i = count - 1; i >= 0; i--) {
    const upBtn = rows.nth(i).locator("td").last().locator("button").first();
    if (await upBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
      // Check if it's actually the up button (ChevronUp)
      const svg = upBtn.locator("svg");
      if (await svg.count() > 0) {
        await upBtn.click();
        await wait(page, 2000);
        break;
      }
    }
  }

  const after = await getOrder();
  console.log("After:", after);
  expect(after).not.toEqual(before);

  // REFRESH
  await page.reload();
  await page.waitForLoadState("networkidle");
  await wait(page, 3000);

  const afterRefresh = await getOrder();
  console.log("After refresh:", afterRefresh);
  expect(afterRefresh).toEqual(after);
  console.log("✅ Reorder persists after page refresh!");

  // Swap back: find the moved row and click down
  for (let i = 0; i < afterRefresh.length; i++) {
    if (afterRefresh[i] !== before[i]) {
      const downBtn = rows.nth(i).locator("td").last().locator("button").nth(1);
      if (await downBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
        await downBtn.click();
        await wait(page, 1000);
        break;
      }
    }
  }
});

// ═══════════════════════════════════════════════════
// TEST 2: Create + Edit persists after refresh
// ═══════════════════════════════════════════════════
test("CREATE+EDIT persists after refresh", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Create
  await page.locator('button:has-text("New Class")').first().click();
  await wait(page, 800);
  const dialog = page.locator('.md-dialog');
  await expect(dialog).toBeVisible({ timeout: 5000 });
  await dialog.locator('input').nth(0).fill("PersistTest");
  await dialog.locator('input').nth(1).fill("to be edited");
  await dialog.locator('button:has-text("Save")').click();
  await wait(page, 2000);
  await expect(page.locator('td:has-text("PersistTest")').first()).toBeVisible({ timeout: 10000 });

  // Edit it
  const row = page.locator('tr:has(td:has-text("PersistTest"))').first();
  const editBtn = row.locator('button').filter({ has: page.locator('.lucide-pencil') }).first();
  await editBtn.click();
  await wait(page, 800);
  const editDialog = page.locator('.md-dialog');
  await expect(editDialog).toBeVisible({ timeout: 5000 });
  const nameInput = editDialog.locator('input').nth(0);
  await nameInput.clear();
  await nameInput.fill("Persist-EDITED");
  await editDialog.locator('button:has-text("Save")').click();
  await wait(page, 2000);
  await expect(page.locator('td:has-text("Persist-EDITED")').first()).toBeVisible({ timeout: 10000 });

  // REFRESH
  await page.reload();
  await page.waitForLoadState("networkidle");
  await wait(page, 3000);

  await expect(page.locator('td:has-text("Persist-EDITED")').first()).toBeVisible({ timeout: 10000 });
  console.log("✅ Edit persists after refresh!");

  // Cleanup
  const editedRow = page.locator('tr:has(td:has-text("Persist-EDITED"))').first();
  const delBtn = editedRow.locator('button').filter({ has: page.locator('.lucide-trash-2') }).first();
  await delBtn.click();
  await wait(page, 500);
  const confirmBtn = page.locator('.md-dialog button:has-text("Delete")').last();
  if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await confirmBtn.click();
    await wait(page, 1500);
  }
});

// ═══════════════════════════════════════════════════
// TEST 3: Delete persists after refresh
// ═══════════════════════════════════════════════════
test("DELETE persists after refresh", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Create
  await page.locator('button:has-text("New Class")').first().click();
  await wait(page, 800);
  const dialog = page.locator('.md-dialog');
  await expect(dialog).toBeVisible({ timeout: 5000 });
  await dialog.locator('input').nth(0).fill("DeleteTest");
  await dialog.locator('input').nth(1).fill("will be deleted");
  await dialog.locator('button:has-text("Save")').click();
  await wait(page, 2000);
  await expect(page.locator('td:has-text("DeleteTest")').first()).toBeVisible({ timeout: 10000 });

  // Delete it
  const row = page.locator('tr:has(td:has-text("DeleteTest"))').first();
  const delBtn = row.locator('button').filter({ has: page.locator('.lucide-trash-2') }).first();
  await delBtn.click();
  await wait(page, 500);
  const confirmBtn = page.locator('.md-dialog button:has-text("Delete")').last();
  if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
    await confirmBtn.click();
    await wait(page, 2000);
  }
  const stillExists = await page.locator('td:has-text("DeleteTest")').first().isVisible({ timeout: 3000 }).catch(() => false);
  expect(stillExists).toBe(false);

  // REFRESH
  await page.reload();
  await page.waitForLoadState("networkidle");
  await wait(page, 3000);

  const existsAfterRefresh = await page.locator('td:has-text("DeleteTest")').first().isVisible({ timeout: 3000 }).catch(() => false);
  expect(existsAfterRefresh).toBe(false);
  console.log("✅ Delete persists after page refresh!");
});
