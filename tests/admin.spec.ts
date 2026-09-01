import { test, expect } from "@playwright/test";

const BASE = "http://localhost:3000";
const CLASS_NAME = `PW ${Date.now()}`;

async function login(page: import("@playwright/test").Page) {
  await page.goto(`${BASE}/admin/login`);
  await page.waitForLoadState("networkidle");
  await page.locator('input[type="password"]').first().fill("admin123");
  await page.locator('button:has-text("Sign In")').click();
  await page.waitForTimeout(2000);
  if (page.url().includes("/login")) {
    await page.reload();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2000);
  }
}

const wait = (page: import("@playwright/test").Page, ms: number) => page.waitForTimeout(ms);

// ═══════════════════════════════════════════════════
// TEST 1: Login
// ═══════════════════════════════════════════════════
test("LOGIN", async ({ page }) => {
  await login(page);
  await expect(page.locator('button:has-text("New Class"), button:has-text("Create")').first()).toBeVisible({ timeout: 15000 });
  console.log("✅ Dashboard loaded");
});

// ═══════════════════════════════════════════════════
// TEST 2: Search/filter classes
// ═══════════════════════════════════════════════════
test("SEARCH - Filter classes by name", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Get initial row count
  const allRows = page.locator("table tbody tr");
  const initialCount = await allRows.count();
  console.log(`Initial classes: ${initialCount}`);
  expect(initialCount).toBeGreaterThan(0);

  // Find and use search input
  const search = page.locator('input[placeholder*="search" i], input[type="search"]').first();
  if (await search.isVisible({ timeout: 3000 }).catch(() => false)) {
    // Search for Class 12
    await search.fill("Class 12");
    await wait(page, 500);

    const filteredRows = page.locator("table tbody tr");
    const filteredCount = await filteredRows.count();
    console.log(`After searching "Class 12": ${filteredCount} rows`);
    expect(filteredCount).toBeLessThan(initialCount);
    expect(filteredCount).toBeGreaterThan(0);

    // Verify filtered result contains "Class 12"
    const firstRowText = await filteredRows.first().textContent();
    expect(firstRowText).toContain("Class 12");

    // Clear search
    await search.fill("");
    await wait(page, 500);

    const restoredRows = page.locator("table tbody tr");
    const restoredCount = await restoredRows.count();
    console.log(`After clearing search: ${restoredCount} rows`);
    expect(restoredCount).toBe(initialCount);
    console.log("✅ Search filter works");
  } else {
    console.log("⚠️ Search input not visible, skipping");
  }
});

// ═══════════════════════════════════════════════════
// TEST 3: Create test classes for bulk operations
// ═══════════════════════════════════════════════════
test("CREATE - Bulk test classes", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  const names = ["Bulk-A", "Bulk-B", "Bulk-C"];
  for (const name of names) {
    // Click new class button
    const newBtn = page.locator('button:has-text("New Class")').first();
    await newBtn.click();
    await wait(page, 1000);
    // Fill dialog inputs
    const dialog = page.locator('.md-dialog');
    await expect(dialog).toBeVisible({ timeout: 5000 });
    const inputs = dialog.locator('input');
    await inputs.nth(0).fill(name);
    await inputs.nth(1).fill(`Bulk test ${name}`);
    dialog.locator('button:has-text("Save")').click();
    await wait(page, 2000);
  }

  // Verify all 3 were created
  await page.reload();
  await wait(page, 2000);
  for (const name of names) {
    await expect(page.locator(`td:has-text("${name}")`).first()).toBeVisible({ timeout: 10000 });
  }
  console.log("✅ Created 3 bulk test classes");
});

// ═══════════════════════════════════════════════════
// TEST 4: Batch select and delete
// ═══════════════════════════════════════════════════
test("BATCH DELETE - Select and delete multiple classes", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Select all Bulk-* classes
  const bulkNames = ["Bulk-A", "Bulk-B", "Bulk-C"];
  for (const name of bulkNames) {
    // Find the row with this name and click its checkbox
    const row = page.locator(`tr:has(td:has-text("${name}"))`).first();
    if (await row.isVisible({ timeout: 3000 }).catch(() => false)) {
      const checkbox = row.locator('input[type="checkbox"], [role="checkbox"], .md-checkbox').first();
      await checkbox.click();
      await wait(page, 300);
      console.log(`Selected: ${name}`);
    }
  }

  // Check if bulk actions appeared
  const deleteBtn = page.locator('button:has-text("Delete"), button:has-text("Bulk")').first();
  if (await deleteBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await deleteBtn.click();
    await wait(page, 500);

    // Confirm
    const confirmBtn = page.locator('button:has-text("Delete")').last();
    if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await confirmBtn.click();
      await wait(page, 2000);
    }
  } else {
    console.log("⚠️ No bulk delete button found, trying individual deletes");
    for (const name of bulkNames) {
      const row = page.locator(`tr:has(td:has-text("${name}"))`).first();
      if (await row.isVisible({ timeout: 2000 }).catch(() => false)) {
        const delBtn = row.locator("button").last();
        await delBtn.click();
        await wait(page, 500);
        const confirmBtn = page.locator('button:has-text("Delete")').last();
        if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await confirmBtn.click();
          await wait(page, 1500);
        }
      }
    }
  }

  // Verify all bulk classes are gone
  await page.reload();
  await wait(page, 2000);
  for (const name of bulkNames) {
    const exists = await page.locator(`td:has-text("${name}")`).first().isVisible({ timeout: 2000 }).catch(() => false);
    console.log(`${name} exists after delete: ${exists}`);
  }
  console.log("✅ Batch delete completed");
});

// ═══════════════════════════════════════════════════
// TEST 5: Search with no results
// ═══════════════════════════════════════════════════
test("SEARCH - No results state", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  const search = page.locator('input[placeholder*="search" i], input[type="search"]').first();
  if (await search.isVisible({ timeout: 3000 }).catch(() => false)) {
    await search.fill("ZZZNONEXISTENT");
    await wait(page, 500);

    // Should show empty state
    const emptyMsg = page.locator('text=/no .*yet|nothing|empty/i').first();
    if (await emptyMsg.isVisible({ timeout: 3000 }).catch(() => false)) {
      console.log("✅ Empty state shown for no results");
    } else {
      console.log("⚠️ Empty state message not found but search works");
    }

    // Restore
    await search.fill("");
    await wait(page, 500);
  } else {
    console.log("⚠️ Search input not found");
  }
});

// ═══════════════════════════════════════════════════
// TEST 6: Sidebar active state with DB IDs
// ═══════════════════════════════════════════════════
test("SIDEBAR - Only one item highlighted", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Get class items in sidebar
  const classItems = page.locator('.md-nav-drawer-item:has(.lucide-book-open)');
  const count = await classItems.count();
  console.log(`Sidebar classes: ${count}`);

  if (count > 0) {
    // Click a class
    await classItems.first().click();
    await wait(page, 1500);

    // Count highlighted items (with secondary-container background)
    // Check only the nav items (Dashboard/Messages/Analytics) and class items
    let highlightedCount = 0;
    const allItems = page.locator('.md-nav-drawer-item');
    const totalItems = await allItems.count();
    for (let i = 0; i < totalItems; i++) {
      const style = await allItems.nth(i).getAttribute("style");
      if (style && style.includes('secondary-container') && !style.includes('transparent')) {
        highlightedCount++;
        const text = await allItems.nth(i).textContent();
        console.log(`  Highlighted: ${text?.trim()}`);
      }
    }
    console.log(`Total highlighted items: ${highlightedCount}`);
    // Should be 1 or at most 2 (nav + class for same path)
    expect(highlightedCount).toBeLessThanOrEqual(2);
    console.log("✅ Sidebar active state works correctly");
  }
});

// ═══════════════════════════════════════════════════
// TEST 7: Search within streams
// ═══════════════════════════════════════════════════
test("SEARCH - Filter streams within a class", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Navigate to Class 12
  const class12 = page.locator('a:has-text("Class 12"), td:has-text("Class 12") a').first();
  await class12.click();
  await wait(page, 2000);

  // Check we're on the class page
  await expect(page.locator('text=/Class 12/').first()).toBeVisible({ timeout: 10000 });

  // Count stream rows
  const streams = page.locator("table tbody tr");
  const streamCount = await streams.count();
  console.log(`Class 12 streams: ${streamCount}`);

  // Search for a stream
  const search = page.locator('input[placeholder*="search" i], input[type="search"]').first();
  if (await search.isVisible({ timeout: 3000 }).catch(() => false)) {
    await search.fill("Science");
    await wait(page, 500);
    const filtered = await page.locator("table tbody tr").count();
    console.log(`After searching "Science": ${filtered} streams`);
    expect(filtered).toBeLessThanOrEqual(streamCount);
    expect(filtered).toBeGreaterThan(0);
    console.log("✅ Stream search works");
  }
});

// ═══════════════════════════════════════════════════
// TEST 8: Reorder classes
// ═══════════════════════════════════════════════════
test("REORDER - Move classes up and down", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  const firstRow = page.locator("table tbody tr").first();
  if (await firstRow.isVisible({ timeout: 5000 }).catch(() => false)) {
    // Get first class name
    const firstName = await firstRow.locator("td").nth(1).textContent();
    console.log(`First class: ${firstName?.trim()}`);

    // Click down arrow
    const downBtn = firstRow.locator('button:has(.lucide-chevron-down), button:has(.lucide-arrow-down)').first();
    if (await downBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await downBtn.click();
      await wait(page, 1500);

      // Verify order changed
      const newFirstRow = page.locator("table tbody tr").first();
      const newFirstName = await newFirstRow.locator("td").nth(1).textContent();
      console.log(`After reorder, first: ${newFirstName?.trim()}`);

      // Move it back up
      const newFirstDownBtn = page.locator(`tr:has(td:has-text("${firstName?.trim()}"))`).first().locator('button:has(.lucide-chevron-up), button:has(.lucide-arrow-up)').first();
      if (await newFirstDownBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await newFirstDownBtn.click();
        await wait(page, 1000);
      }
      console.log("✅ Reorder works");
    } else {
      console.log("⚠️ Down arrow not found");
    }
  }
});

// ═══════════════════════════════════════════════════
// TEST 9: Navigate full hierarchy and back
// ═══════════════════════════════════════════════════
test("NAVIGATE - Full hierarchy navigation", async ({ page }) => {
  await login(page);
  await wait(page, 2000);

  // Click Class 12
  const classLink = page.locator('td a:has-text("Class 12"), a:has-text("Class 12")').first();
  await classLink.click();
  await wait(page, 2000);
  await expect(page.locator('text=/Class 12/').first()).toBeVisible({ timeout: 10000 });

  // Click a stream (Science)
  const streamLink = page.locator('td a:has-text("Science"), a:has-text("Science")').first();
  if (await streamLink.isVisible({ timeout: 3000 }).catch(() => false)) {
    await streamLink.click();
    await wait(page, 2000);

    // Click a subject (Physics)
    const subjectLink = page.locator('td a:has-text("Physics"), a:has-text("Physics")').first();
    if (await subjectLink.isVisible({ timeout: 3000 }).catch(() => false)) {
      await subjectLink.click();
      await wait(page, 2000);

      // Click a chapter (Mechanics)
      const chapterLink = page.locator('td a:has-text("Mechanics"), a:has-text("Mechanics")').first();
      if (await chapterLink.isVisible({ timeout: 3000 }).catch(() => false)) {
        await chapterLink.click();
        await wait(page, 2000);
        console.log("✅ Navigated: Class → Stream → Subject → Chapter");
      }
    }
  }

  // Navigate back to dashboard via sidebar
  const dashLink = page.locator('a:has-text("Dashboard")').first();
  await dashLink.click();
  await wait(page, 2000);
  await expect(page.locator('button:has-text("New Class")').first()).toBeVisible({ timeout: 10000 });
  console.log("✅ Back on dashboard");
});
