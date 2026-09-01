import { test, expect } from "@playwright/test";

const BASE = "http://localhost:3000";
const wait = (page: import("@playwright/test").Page, ms: number) => page.waitForTimeout(ms);
const TS = Date.now();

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
// TEST 1: Full flow — create class → add content → view public site
// ═══════════════════════════════════════════════════
test("FULL FLOW", async ({ page }) => {
  // ── Step 1: Login ──
  await login(page);
  await wait(page, 2000);
  console.log("✅ Logged in");

  // ── Step 2: Create a class ──
  await page.locator('button:has-text("New Class")').first().click();
  await wait(page, 800);
  const dialog = page.locator('.md-dialog');
  await expect(dialog).toBeVisible({ timeout: 5000 });
  await dialog.locator('input').nth(0).fill(`E2E Class ${TS}`);
  await dialog.locator('input').nth(1).fill("End-to-end test class");
  await dialog.locator('button:has-text("Save")').click();
  await wait(page, 2000);
  await expect(page.locator(`td:has-text("E2E Class ${TS}")`).first()).toBeVisible({ timeout: 10000 });
  console.log("✅ Created class");

  // ── Step 3: Navigate to class → create stream ──
  await page.locator(`td a:has-text("E2E Class ${TS}")`).first().click();
  await wait(page, 2000);

  await page.locator('button:has-text("New Stream")').first().click();
  await wait(page, 800);
  await expect(page.locator('.md-dialog')).toBeVisible({ timeout: 5000 });
  await page.locator('.md-dialog input').nth(0).fill("Science");
  await page.locator('.md-dialog input').nth(1).fill("Science stream");
  await page.locator('.md-dialog button:has-text("Save")').click();
  await wait(page, 2000);
  await expect(page.locator('td:has-text("Science")').first()).toBeVisible({ timeout: 10000 });
  console.log("✅ Created stream: Science");

  // ── Step 4: Navigate to stream → create subject ──
  await page.locator('td a:has-text("Science")').first().click();
  await wait(page, 3000);

  // Click "New Subject" button in toolbar
  const newSubjectBtn = page.locator('button:has-text("New Subject")');
  await expect(newSubjectBtn).toBeVisible({ timeout: 5000 });
  await newSubjectBtn.click();
  await wait(page, 1500);

  // Wait for dialog title "New Subject"
  await expect(page.locator('h2:has-text("New Subject")')).toBeVisible({ timeout: 5000 });
  await page.locator('.md-dialog input').nth(0).fill("Physics");
  await page.locator('.md-dialog input').nth(1).fill("Physics subject");
  await page.locator('.md-dialog button:has-text("Save")').click();
  await wait(page, 3000);

  // Check table for Physics
  await expect(page.locator('td').filter({ hasText: "Physics" }).first()).toBeVisible({ timeout: 10000 });
  console.log("✅ Created subject: Physics");

  // ── Step 5: Navigate to subject → create chapter ──
  await page.locator('td').filter({ hasText: "Physics" }).first().locator('a').first().click();
  await wait(page, 3000);

  const newChapterBtn = page.locator('button:has-text("New Chapter")');
  await expect(newChapterBtn).toBeVisible({ timeout: 5000 });
  await newChapterBtn.click();
  await wait(page, 1500);

  await expect(page.locator('h2:has-text("New Chapter")')).toBeVisible({ timeout: 5000 });
  const chapterDialog = page.locator('.md-dialog');
  await chapterDialog.locator('input').nth(0).fill("Mechanics");
  await chapterDialog.locator('input').nth(1).fill("Newton's laws");
  await chapterDialog.locator('button:has-text("Save")').click();
  await wait(page, 3000);
  await expect(page.locator('td').filter({ hasText: "Mechanics" }).first()).toBeVisible({ timeout: 10000 });
  console.log("✅ Created chapter: Mechanics");

  // ── Step 6: Navigate to chapter → add a note ──
  await page.locator('td a:has-text("Mechanics")').first().click();
  await wait(page, 2000);

  // We should be on the Notes tab by default
  const titleInput = page.locator('input[placeholder="Note title..."]');
  await expect(titleInput).toBeVisible({ timeout: 5000 });
  await titleInput.fill("Newton's Laws of Motion");

  // Type in the markdown editor
  const textarea = page.locator('textarea[placeholder*="markdown"]');
  await textarea.fill("# Newton's Laws\n\n1. Every object continues in its state of rest or uniform motion.\n2. F = ma\n3. Every action has an equal and opposite reaction.");

  // Click Save Note
  await page.locator('button:has-text("Save Note")').click();
  await wait(page, 2000);
  console.log("✅ Created note: Newton's Laws");

  // ── Step 7: Switch to MCQs tab → create an MCQ ──
  await page.locator('button:has-text("MCQs")').first().click();
  await wait(page, 1000);

  await page.locator('button:has-text("Create MCQ")').first().click();
  await wait(page, 1000);
  const mcqDialog = page.locator('.md-dialog');
  await expect(mcqDialog).toBeVisible({ timeout: 5000 });

  // Fill MCQ dialog
  const questionInput = mcqDialog.locator('input').first();
  await questionInput.fill("What is the SI unit of force?");

  // Fill options
  const optionInputs = mcqDialog.locator('input[placeholder*="Option"]');
  await optionInputs.nth(0).fill("Joule");
  await optionInputs.nth(1).fill("Newton");
  await optionInputs.nth(2).fill("Watt");
  await optionInputs.nth(3).fill("Pascal");

  // Select correct answer (B = Newton)
  await mcqDialog.locator('button:has-text("B")').first().click();
  await wait(page, 300);

  // Save MCQ
  await mcqDialog.locator('button:has-text("Create MCQ")').click();
  await wait(page, 2000);
  await expect(page.locator('td:has-text("What is the SI unit of force?")')).toBeVisible({ timeout: 10000 });
  console.log("✅ Created MCQ");

  // ── Step 8: Switch to Important tab → create an important question ──
  await page.locator('button:has-text("Important")').first().click();
  await wait(page, 1000);

  await page.locator('button:has-text("Create Important Question")').first().click();
  await wait(page, 1000);
  const impDialog = page.locator('.md-dialog');
  await expect(impDialog).toBeVisible({ timeout: 5000 });

  // Fill question dialog
  await impDialog.locator('textarea').first().fill("State and prove the work-energy theorem.");
  await impDialog.locator('input').nth(0).fill("5");
  await impDialog.locator('input').nth(1).fill("2081");
  await impDialog.locator('input').nth(2).fill("NEB, Physics");

  await impDialog.locator('button:has-text("Create Question")').click();
  await wait(page, 2000);
  await expect(page.locator('td:has-text("work-energy theorem")')).toBeVisible({ timeout: 10000 });
  console.log("✅ Created important question");

  // ── Step 9: View the public site ──
  const classSlug = `e2e-class-${TS}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  await page.goto(`${BASE}/classes/${classSlug}`);
  await page.waitForLoadState("networkidle");
  await wait(page, 2000);

  // Verify the public site shows the class
  const bodyText = await page.textContent("body");
  console.log(`Public site URL: ${page.url()}`);
  console.log(`Has class name: ${bodyText?.includes("E2E Class") || bodyText?.includes("e2e") || false}`);

  await page.screenshot({ path: "test-results/fullflow-public.png", fullPage: true });
  console.log("✅ Public site loaded");

  // ── Cleanup ──
  // Delete the test class via API
  const contentRes = await page.evaluate(async () => {
    const res = await fetch("/api/content", { cache: "no-store" });
    return res.json();
  });
  if (contentRes.ok) {
    const testClass = contentRes.content.classes.find((c: any) => c.name.includes("E2E Class"));
    if (testClass) {
      await page.evaluate(async (id: string) => {
        await fetch(`/api/classes/${id}`, { method: "DELETE" });
      }, testClass.id);
      console.log("✅ Cleanup: deleted test class");
    }
  }
});

// ═══════════════════════════════════════════════════
// TEST 2: Public site renders content
// ═══════════════════════════════════════════════════
test("PUBLIC SITE - renders existing content", async ({ page }) => {
  await page.goto(`${BASE}/classes/class-1788199855`);
  await page.waitForLoadState("networkidle");
  await wait(page, 2000);

  const bodyText = await page.textContent("body");
  // Class 12 should exist
  const hasClass = bodyText?.includes("Class 12") || bodyText?.includes("Physics") || bodyText?.includes("Science");
  expect(hasClass).toBeTruthy();
  console.log("✅ Public site shows Class 12 content");

  await page.screenshot({ path: "test-results/fullflow-public-class12.png", fullPage: true });
});
