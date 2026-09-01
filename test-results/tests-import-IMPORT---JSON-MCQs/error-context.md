# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/import.spec.ts >> IMPORT - JSON MCQs
- Location: tests/import.spec.ts:49:5

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.click: Test timeout of 120000ms exceeded.
Call log:
  - waiting for locator('button:has-text("MCQs")').first()

```

# Page snapshot

```yaml
- generic [active] [ref=f6e1]:
  - generic [ref=f6e3]:
    - complementary [ref=f6e4]:
      - generic [ref=f6e5]:
        - link "NEB Notes Admin Panel" [ref=f6e6] [cursor=pointer]:
          - /url: /admin
          - generic [ref=f6e8]:
            - generic [ref=f6e9]: NEB Notes
            - generic [ref=f6e10]: Admin Panel
        - generic [ref=f6e11]:
          - generic [ref=f6e12]: Navigation
          - link "Dashboard" [ref=f6e13] [cursor=pointer]:
            - /url: /admin
          - link "Messages" [ref=f6e23] [cursor=pointer]:
            - /url: /admin/contact-messages
          - link "Analytics" [ref=f6e28] [cursor=pointer]:
            - /url: /admin/analytics
        - generic [ref=f6e34]:
          - button "Classes" [ref=f6e36] [cursor=pointer]
          - link "E2E Class 1788267668335 1" [ref=f6e39] [cursor=pointer]:
            - /url: /admin/1788267678440-xlm8vp
            - generic [ref=f6e43]: E2E Class 1788267668335
            - generic [ref=f6e44]: "1"
          - link "E2E Class 1788267520504 1" [ref=f6e45] [cursor=pointer]:
            - /url: /admin/1788267529639-d7rjm3
            - generic [ref=f6e49]: E2E Class 1788267520504
            - generic [ref=f6e50]: "1"
          - link "E2E Class 1788267106604 1" [ref=f6e51] [cursor=pointer]:
            - /url: /admin/1788267115446-gp34fh
            - generic [ref=f6e55]: E2E Class 1788267106604
            - generic [ref=f6e56]: "1"
          - link "Class 10 0" [ref=f6e57] [cursor=pointer]:
            - /url: /admin/1788248155003-n9l0gn
            - generic [ref=f6e61]: Class 10
            - generic [ref=f6e62]: "0"
          - link "Class 11 5" [ref=f6e63] [cursor=pointer]:
            - /url: /admin/class-11
            - generic [ref=f6e67]: Class 11
            - generic [ref=f6e68]: "5"
          - link "Class 12 4" [ref=f6e69] [cursor=pointer]:
            - /url: /admin/class-1788199855
            - generic [ref=f6e73]: Class 12
            - generic [ref=f6e74]: "4"
        - generic [ref=f6e76]:
          - link "View Site" [ref=f6e77] [cursor=pointer]:
            - /url: /
          - button "Dark mode" [ref=f6e82] [cursor=pointer]
    - generic [ref=f6e86]:
      - banner [ref=f6e87]:
        - generic [ref=f6e88]: Dashboard
        - button "Refresh" [ref=f6e89] [cursor=pointer]
        - button "Dark mode" [ref=f6e96] [cursor=pointer]
      - main [ref=f6e100]:
        - generic [ref=f6e101]:
          - status
          - generic [ref=f6e102]:
            - generic [ref=f6e103]:
              - generic [ref=f6e109]:
                - generic [ref=f6e110]: "6"
                - generic [ref=f6e111]: Classes
              - generic [ref=f6e118]:
                - generic [ref=f6e119]: "9"
                - generic [ref=f6e120]: Streams
              - generic [ref=f6e125]:
                - generic [ref=f6e126]: "12"
                - generic [ref=f6e127]: Subjects
              - generic [ref=f6e133]:
                - generic [ref=f6e134]: "14"
                - generic [ref=f6e135]: Notes
              - generic [ref=f6e141]:
                - generic [ref=f6e142]: "31"
                - generic [ref=f6e143]: Questions
            - generic [ref=f6e144]:
              - textbox "Search classes..." [ref=f6e149]
              - button "New Class" [ref=f6e151] [cursor=pointer]
            - table [ref=f6e154]:
              - rowgroup [ref=f6e155]:
                - row [ref=f6e156]:
                  - columnheader [ref=f6e157]:
                    - button [ref=f6e158] [cursor=pointer]
                  - columnheader "Class" [ref=f6e159]
                  - columnheader "Streams" [ref=f6e160]
                  - columnheader "Subjects" [ref=f6e161]
                  - columnheader "Chapters" [ref=f6e162]
                  - columnheader "Notes" [ref=f6e163]
                  - columnheader "MCQs" [ref=f6e164]
                  - columnheader "Actions" [ref=f6e165]
              - rowgroup [ref=f6e166]:
                - row [ref=f6e167]:
                  - cell [ref=f6e168]:
                    - button [ref=f6e169] [cursor=pointer]
                  - cell [ref=f6e170]:
                    - link "E2E Class 1788267668335 End-to-end test class" [ref=f6e171] [cursor=pointer]:
                      - /url: /admin/1788267678440-xlm8vp
                      - generic [ref=f6e172]:
                        - generic [ref=f6e173]: E2E Class 1788267668335
                        - generic [ref=f6e174]: End-to-end test class
                  - cell "1" [ref=f6e175]
                  - cell "1" [ref=f6e177]
                  - cell "1" [ref=f6e179]
                  - cell "1" [ref=f6e181]
                  - cell "1" [ref=f6e183]
                  - cell [ref=f6e185]:
                    - generic [ref=f6e186]:
                      - generic [ref=f6e187]:
                        - button [ref=f6e188] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e191]:
                        - button [ref=f6e192] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e196]:
                        - button [ref=f6e197] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e201]:
                  - cell [ref=f6e202]:
                    - button [ref=f6e203] [cursor=pointer]
                  - cell [ref=f6e204]:
                    - link "E2E Class 1788267520504 End-to-end test class" [ref=f6e205] [cursor=pointer]:
                      - /url: /admin/1788267529639-d7rjm3
                      - generic [ref=f6e206]:
                        - generic [ref=f6e207]: E2E Class 1788267520504
                        - generic [ref=f6e208]: End-to-end test class
                  - cell "1" [ref=f6e209]
                  - cell "1" [ref=f6e211]
                  - cell "0" [ref=f6e213]
                  - cell "0" [ref=f6e215]
                  - cell "0" [ref=f6e217]
                  - cell [ref=f6e219]:
                    - generic [ref=f6e220]:
                      - generic [ref=f6e221]:
                        - button [ref=f6e222] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e225]:
                        - button [ref=f6e226] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e230]:
                        - button [ref=f6e231] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e235]:
                  - cell [ref=f6e236]:
                    - button [ref=f6e237] [cursor=pointer]
                  - cell [ref=f6e238]:
                    - link "E2E Class 1788267106604 End-to-end test class" [ref=f6e239] [cursor=pointer]:
                      - /url: /admin/1788267115446-gp34fh
                      - generic [ref=f6e240]:
                        - generic [ref=f6e241]: E2E Class 1788267106604
                        - generic [ref=f6e242]: End-to-end test class
                  - cell "1" [ref=f6e243]
                  - cell "1" [ref=f6e245]
                  - cell "0" [ref=f6e247]
                  - cell "0" [ref=f6e249]
                  - cell "0" [ref=f6e251]
                  - cell [ref=f6e253]:
                    - generic [ref=f6e254]:
                      - generic [ref=f6e255]:
                        - button [ref=f6e256] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e259]:
                        - button [ref=f6e260] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e264]:
                        - button [ref=f6e265] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e269]:
                  - cell [ref=f6e270]:
                    - button [ref=f6e271] [cursor=pointer]
                  - cell [ref=f6e272]:
                    - link "Class 10 Opt Maths, Economics" [ref=f6e273] [cursor=pointer]:
                      - /url: /admin/1788248155003-n9l0gn
                      - generic [ref=f6e274]:
                        - generic [ref=f6e275]: Class 10
                        - generic [ref=f6e276]: Opt Maths, Economics
                  - cell "2" [ref=f6e277]
                  - cell "0" [ref=f6e279]
                  - cell "0" [ref=f6e281]
                  - cell "0" [ref=f6e283]
                  - cell "0" [ref=f6e285]
                  - cell [ref=f6e287]:
                    - generic [ref=f6e288]:
                      - generic [ref=f6e289]:
                        - button [ref=f6e290] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e293]:
                        - button [ref=f6e294] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e298]:
                        - button [ref=f6e299] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e303]:
                  - cell [ref=f6e304]:
                    - button [ref=f6e305] [cursor=pointer]
                  - cell [ref=f6e306]:
                    - link "Class 11 Science, Management, Humanities" [ref=f6e307] [cursor=pointer]:
                      - /url: /admin/class-11
                      - generic [ref=f6e308]:
                        - generic [ref=f6e309]: Class 11
                        - generic [ref=f6e310]: Science, Management, Humanities
                  - cell "2" [ref=f6e311]
                  - cell "5" [ref=f6e313]
                  - cell "7" [ref=f6e315]
                  - cell "7" [ref=f6e317]
                  - cell "4" [ref=f6e319]
                  - cell [ref=f6e321]:
                    - generic [ref=f6e322]:
                      - generic [ref=f6e323]:
                        - button [ref=f6e324] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e327]:
                        - button [ref=f6e328] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e331]:
                        - button [ref=f6e332] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e336]:
                        - button [ref=f6e337] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e341]:
                  - cell [ref=f6e342]:
                    - button [ref=f6e343] [cursor=pointer]
                  - cell [ref=f6e344]:
                    - link "Class 12 Science and Management" [ref=f6e345] [cursor=pointer]:
                      - /url: /admin/class-1788199855
                      - generic [ref=f6e346]:
                        - generic [ref=f6e347]: Class 12
                        - generic [ref=f6e348]: Science and Management
                  - cell "2" [ref=f6e349]
                  - cell "4" [ref=f6e351]
                  - cell "9" [ref=f6e353]
                  - cell "6" [ref=f6e355]
                  - cell "18" [ref=f6e357]
                  - cell [ref=f6e359]:
                    - generic [ref=f6e360]:
                      - generic [ref=f6e361]:
                        - button [ref=f6e362] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e365]:
                        - button [ref=f6e366] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e369]:
                        - button [ref=f6e370] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e374]:
                        - button [ref=f6e375] [cursor=pointer]
                        - text: Delete
  - button "Open Next.js Dev Tools" [ref=f6e384] [cursor=pointer]
  - alert [ref=f6e388]
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | import path from "path";
  3   | 
  4   | const BASE = "http://localhost:3000";
  5   | const wait = (page: import("@playwright/test").Page, ms: number) => page.waitForTimeout(ms);
  6   | 
  7   | async function login(page: import("@playwright/test").Page) {
  8   |   await page.goto(`${BASE}/admin/login`);
  9   |   await page.waitForLoadState("networkidle");
  10  |   await page.locator('input[type="password"]').first().fill("admin123");
  11  |   await page.locator('button:has-text("Sign In")').click();
  12  |   await page.waitForTimeout(3000);
  13  |   if (page.url().includes("/login")) {
  14  |     await page.reload();
  15  |     await page.waitForLoadState("networkidle");
  16  |     await page.waitForTimeout(2000);
  17  |   }
  18  | }
  19  | 
  20  | async function navigateToMechanics(page: import("@playwright/test").Page) {
  21  |   await login(page);
  22  |   await wait(page, 2000);
  23  | 
  24  |   const class12 = page.locator('td a:has-text("Class 12")').first();
  25  |   if (await class12.isVisible({ timeout: 3000 }).catch(() => false)) {
  26  |     await class12.click();
  27  |     await wait(page, 2000);
  28  |   }
  29  |   const science = page.locator('td a:has-text("Science")').first();
  30  |   if (await science.isVisible({ timeout: 3000 }).catch(() => false)) {
  31  |     await science.click();
  32  |     await wait(page, 2000);
  33  |   }
  34  |   const physics = page.locator('td a:has-text("Physics")').first();
  35  |   if (await physics.isVisible({ timeout: 3000 }).catch(() => false)) {
  36  |     await physics.click();
  37  |     await wait(page, 2000);
  38  |   }
  39  |   const mechanics = page.locator('td a:has-text("Mechanics")').first();
  40  |   if (await mechanics.isVisible({ timeout: 3000 }).catch(() => false)) {
  41  |     await mechanics.click();
  42  |     await wait(page, 2000);
  43  |   }
  44  | }
  45  | 
  46  | // ═══════════════════════════════════════════════════
  47  | // TEST 1: Import MCQs from JSON
  48  | // ═══════════════════════════════════════════════════
  49  | test("IMPORT - JSON MCQs", async ({ page }) => {
  50  |   await navigateToMechanics(page);
  51  | 
  52  |   // Click MCQs tab (the tab pill, not the nav)
> 53  |   await page.locator('button:has-text("MCQs")').first().click();
      |                                                         ^ Error: locator.click: Test timeout of 120000ms exceeded.
  54  |   await wait(page, 1000);
  55  | 
  56  |   const beforeCount = await page.locator("table tbody tr").count();
  57  |   console.log(`MCQs before: ${beforeCount}`);
  58  | 
  59  |   // Click Import button — use the outlined button with upload icon, NOT the tab
  60  |   const importBtn = page.locator('button.md-btn-outlined:has-text("Import")');
  61  |   await expect(importBtn).toBeVisible({ timeout: 5000 });
  62  |   await importBtn.click();
  63  |   await wait(page, 1500);
  64  | 
  65  |   // Dialog should open
  66  |   const dialog = page.locator('.md-dialog');
  67  |   await expect(dialog).toBeVisible({ timeout: 5000 });
  68  | 
  69  |   // Upload JSON file
  70  |   const fileInput = dialog.locator('input[type="file"]');
  71  |   await fileInput.setInputFiles(path.resolve("tests/fixtures/mcq-import.json"));
  72  |   await wait(page, 2000);
  73  | 
  74  |   // Verify preview
  75  |   await expect(dialog.locator('text=3 valid')).toBeVisible({ timeout: 5000 });
  76  |   await expect(dialog.locator('text=What is the SI unit of force?')).toBeVisible();
  77  |   console.log("✅ Preview: 3 valid questions");
  78  | 
  79  |   // Import
  80  |   await dialog.locator('button:has-text("Import 3")').click();
  81  |   await wait(page, 3000);
  82  | 
  83  |   // Verify success
  84  |   await expect(dialog.locator('text=Import Complete')).toBeVisible({ timeout: 10000 });
  85  |   await expect(dialog.locator('text=3 of 3 imported')).toBeVisible();
  86  |   console.log("✅ Import Complete: 3 of 3");
  87  | 
  88  |   await dialog.locator('button:has-text("Done")').click();
  89  |   await wait(page, 2000);
  90  | 
  91  |   const afterCount = await page.locator("table tbody tr").count();
  92  |   expect(afterCount).toBeGreaterThanOrEqual(beforeCount + 3);
  93  |   console.log(`✅ MCQs after: ${afterCount} (was ${beforeCount})`);
  94  | });
  95  | 
  96  | // ═══════════════════════════════════════════════════
  97  | // TEST 2: Import Important from CSV
  98  | // ═══════════════════════════════════════════════════
  99  | test("IMPORT - CSV Important", async ({ page }) => {
  100 |   await navigateToMechanics(page);
  101 | 
  102 |   // Click Important tab
  103 |   await page.locator('button:has-text("Important")').first().click();
  104 |   await wait(page, 1000);
  105 | 
  106 |   const beforeCount = await page.locator("table tbody tr").count();
  107 | 
  108 |   // Click Import
  109 |   const importBtn = page.locator('button.md-btn-outlined:has-text("Import")');
  110 |   await expect(importBtn).toBeVisible({ timeout: 5000 });
  111 |   await importBtn.click();
  112 |   await wait(page, 1500);
  113 | 
  114 |   const dialog = page.locator('.md-dialog');
  115 |   await expect(dialog).toBeVisible({ timeout: 5000 });
  116 | 
  117 |   // Upload CSV
  118 |   const fileInput = dialog.locator('input[type="file"]');
  119 |   await fileInput.setInputFiles(path.resolve("tests/fixtures/question-import.csv"));
  120 |   await wait(page, 2000);
  121 | 
  122 |   await expect(dialog.locator('text=3 valid')).toBeVisible({ timeout: 5000 });
  123 |   console.log("✅ CSV preview: 3 valid");
  124 | 
  125 |   // Check marks shown
  126 |   await expect(dialog.locator('text=Marks: 5').first()).toBeVisible();
  127 |   console.log("✅ Marks visible in preview");
  128 | 
  129 |   // Import
  130 |   await dialog.locator('button:has-text("Import 3")').click();
  131 |   await wait(page, 3000);
  132 | 
  133 |   await expect(dialog.locator('text=Import Complete')).toBeVisible({ timeout: 10000 });
  134 |   console.log("✅ CSV import complete");
  135 | 
  136 |   await dialog.locator('button:has-text("Done")').click();
  137 |   await wait(page, 2000);
  138 | 
  139 |   const afterCount = await page.locator("table tbody tr").count();
  140 |   expect(afterCount).toBeGreaterThanOrEqual(beforeCount + 3);
  141 |   console.log(`✅ Important after: ${afterCount} (was ${beforeCount})`);
  142 | });
  143 | 
  144 | // ═══════════════════════════════════════════════════
  145 | // TEST 3: Validation errors highlighted
  146 | // ═══════════════════════════════════════════════════
  147 | test("IMPORT - Validation errors", async ({ page }) => {
  148 |   await navigateToMechanics(page);
  149 | 
  150 |   await page.locator('button:has-text("MCQs")').first().click();
  151 |   await wait(page, 1000);
  152 | 
  153 |   const importBtn = page.locator('button.md-btn-outlined:has-text("Import")');
```