# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/persist.spec.ts >> REORDER persists after refresh
- Location: tests/persist.spec.ts:22:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

@@ -1,6 +1,7 @@
  Array [
+   "E2E Class 1788268151502End-to-end test class",
    "E2E Class 1788267668335End-to-end test class",
    "Class 12Science and Management",
    "E2E Class 1788267520504End-to-end test class",
    "E2E Class 1788267106604End-to-end test class",
    "Class 10Opt Maths, Economics",
```

# Page snapshot

```yaml
- generic [active] [ref=f12e1]:
  - generic [ref=f12e3]:
    - complementary [ref=f12e4]:
      - generic [ref=f12e5]:
        - link "NEB Notes Admin Panel" [ref=f12e6] [cursor=pointer]:
          - /url: /admin
          - generic [ref=f12e8]:
            - generic [ref=f12e9]: NEB Notes
            - generic [ref=f12e10]: Admin Panel
        - generic [ref=f12e11]:
          - generic [ref=f12e12]: Navigation
          - link "Dashboard" [ref=f12e13] [cursor=pointer]:
            - /url: /admin
          - link "Messages" [ref=f12e23] [cursor=pointer]:
            - /url: /admin/contact-messages
          - link "Analytics" [ref=f12e28] [cursor=pointer]:
            - /url: /admin/analytics
        - generic [ref=f12e34]:
          - button "Classes" [ref=f12e36] [cursor=pointer]
          - link "E2E Class 1788268151502 0" [ref=f12e39] [cursor=pointer]:
            - /url: /admin/1788268162003-l56b1w
            - generic [ref=f12e43]: E2E Class 1788268151502
            - generic [ref=f12e44]: "0"
          - link "E2E Class 1788267668335 1" [ref=f12e45] [cursor=pointer]:
            - /url: /admin/1788267678440-xlm8vp
            - generic [ref=f12e49]: E2E Class 1788267668335
            - generic [ref=f12e50]: "1"
          - link "Class 12 4" [ref=f12e51] [cursor=pointer]:
            - /url: /admin/class-1788199855
            - generic [ref=f12e55]: Class 12
            - generic [ref=f12e56]: "4"
          - link "E2E Class 1788267520504 1" [ref=f12e57] [cursor=pointer]:
            - /url: /admin/1788267529639-d7rjm3
            - generic [ref=f12e61]: E2E Class 1788267520504
            - generic [ref=f12e62]: "1"
          - link "E2E Class 1788267106604 1" [ref=f12e63] [cursor=pointer]:
            - /url: /admin/1788267115446-gp34fh
            - generic [ref=f12e67]: E2E Class 1788267106604
            - generic [ref=f12e68]: "1"
          - link "Class 10 0" [ref=f12e69] [cursor=pointer]:
            - /url: /admin/1788248155003-n9l0gn
            - generic [ref=f12e73]: Class 10
            - generic [ref=f12e74]: "0"
          - link "Class 11 5" [ref=f12e75] [cursor=pointer]:
            - /url: /admin/class-11
            - generic [ref=f12e79]: Class 11
            - generic [ref=f12e80]: "5"
        - generic [ref=f12e82]:
          - link "View Site" [ref=f12e83] [cursor=pointer]:
            - /url: /
          - button "Dark mode" [ref=f12e88] [cursor=pointer]
    - generic [ref=f12e92]:
      - banner [ref=f12e93]:
        - generic [ref=f12e94]: Dashboard
        - button "Refresh" [ref=f12e95] [cursor=pointer]
        - button "Dark mode" [ref=f12e102] [cursor=pointer]
      - main [ref=f12e106]:
        - generic [ref=f12e107]:
          - status
          - generic [ref=f12e108]:
            - generic [ref=f12e109]:
              - generic [ref=f12e115]:
                - generic [ref=f12e116]: "7"
                - generic [ref=f12e117]: Classes
              - generic [ref=f12e124]:
                - generic [ref=f12e125]: "9"
                - generic [ref=f12e126]: Streams
              - generic [ref=f12e131]:
                - generic [ref=f12e132]: "12"
                - generic [ref=f12e133]: Subjects
              - generic [ref=f12e139]:
                - generic [ref=f12e140]: "14"
                - generic [ref=f12e141]: Notes
              - generic [ref=f12e147]:
                - generic [ref=f12e148]: "31"
                - generic [ref=f12e149]: Questions
            - generic [ref=f12e150]:
              - textbox "Search classes..." [ref=f12e155]
              - button "New Class" [ref=f12e157] [cursor=pointer]
            - table [ref=f12e160]:
              - rowgroup [ref=f12e161]:
                - row [ref=f12e162]:
                  - columnheader [ref=f12e163]:
                    - button [ref=f12e164] [cursor=pointer]
                  - columnheader "Class" [ref=f12e165]
                  - columnheader "Streams" [ref=f12e166]
                  - columnheader "Subjects" [ref=f12e167]
                  - columnheader "Chapters" [ref=f12e168]
                  - columnheader "Notes" [ref=f12e169]
                  - columnheader "MCQs" [ref=f12e170]
                  - columnheader "Actions" [ref=f12e171]
              - rowgroup [ref=f12e172]:
                - row [ref=f12e173]:
                  - cell [ref=f12e174]:
                    - button [ref=f12e175] [cursor=pointer]
                  - cell [ref=f12e176]:
                    - link "E2E Class 1788268151502 End-to-end test class" [ref=f12e177] [cursor=pointer]:
                      - /url: /admin/1788268162003-l56b1w
                      - generic [ref=f12e178]:
                        - generic [ref=f12e179]: E2E Class 1788268151502
                        - generic [ref=f12e180]: End-to-end test class
                  - cell "0" [ref=f12e181]
                  - cell "0" [ref=f12e183]
                  - cell "0" [ref=f12e185]
                  - cell "0" [ref=f12e187]
                  - cell "0" [ref=f12e189]
                  - cell [ref=f12e191]:
                    - generic [ref=f12e192]:
                      - generic [ref=f12e193]:
                        - button [ref=f12e194] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e197]:
                        - button [ref=f12e198] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e202]:
                        - button [ref=f12e203] [cursor=pointer]
                        - text: Delete
                - row [ref=f12e207]:
                  - cell [ref=f12e208]:
                    - button [ref=f12e209] [cursor=pointer]
                  - cell [ref=f12e210]:
                    - link "E2E Class 1788267668335 End-to-end test class" [ref=f12e211] [cursor=pointer]:
                      - /url: /admin/1788267678440-xlm8vp
                      - generic [ref=f12e212]:
                        - generic [ref=f12e213]: E2E Class 1788267668335
                        - generic [ref=f12e214]: End-to-end test class
                  - cell "1" [ref=f12e215]
                  - cell "1" [ref=f12e217]
                  - cell "1" [ref=f12e219]
                  - cell "1" [ref=f12e221]
                  - cell "1" [ref=f12e223]
                  - cell [ref=f12e225]:
                    - generic [ref=f12e226]:
                      - generic [ref=f12e227]:
                        - button [ref=f12e228] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e231]:
                        - button [ref=f12e232] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e236]:
                        - button [ref=f12e237] [cursor=pointer]
                        - text: Delete
                - row [ref=f12e241]:
                  - cell [ref=f12e242]:
                    - button [ref=f12e243] [cursor=pointer]
                  - cell [ref=f12e244]:
                    - link "Class 12 Science and Management" [ref=f12e245] [cursor=pointer]:
                      - /url: /admin/class-1788199855
                      - generic [ref=f12e246]:
                        - generic [ref=f12e247]: Class 12
                        - generic [ref=f12e248]: Science and Management
                  - cell "2" [ref=f12e249]
                  - cell "4" [ref=f12e251]
                  - cell "9" [ref=f12e253]
                  - cell "6" [ref=f12e255]
                  - cell "18" [ref=f12e257]
                  - cell [ref=f12e259]:
                    - generic [ref=f12e260]:
                      - generic [ref=f12e261]:
                        - button [ref=f12e262] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f12e265]:
                        - button [ref=f12e266] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e269]:
                        - button [ref=f12e270] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e274]:
                        - button [ref=f12e275] [cursor=pointer]
                        - text: Delete
                - row [ref=f12e279]:
                  - cell [ref=f12e280]:
                    - button [ref=f12e281] [cursor=pointer]
                  - cell [ref=f12e282]:
                    - link "E2E Class 1788267520504 End-to-end test class" [ref=f12e283] [cursor=pointer]:
                      - /url: /admin/1788267529639-d7rjm3
                      - generic [ref=f12e284]:
                        - generic [ref=f12e285]: E2E Class 1788267520504
                        - generic [ref=f12e286]: End-to-end test class
                  - cell "1" [ref=f12e287]
                  - cell "1" [ref=f12e289]
                  - cell "0" [ref=f12e291]
                  - cell "0" [ref=f12e293]
                  - cell "0" [ref=f12e295]
                  - cell [ref=f12e297]:
                    - generic [ref=f12e298]:
                      - generic [ref=f12e299]:
                        - button [ref=f12e300] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f12e303]:
                        - button [ref=f12e304] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e307]:
                        - button [ref=f12e308] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e312]:
                        - button [ref=f12e313] [cursor=pointer]
                        - text: Delete
                - row [ref=f12e317]:
                  - cell [ref=f12e318]:
                    - button [ref=f12e319] [cursor=pointer]
                  - cell [ref=f12e320]:
                    - link "E2E Class 1788267106604 End-to-end test class" [ref=f12e321] [cursor=pointer]:
                      - /url: /admin/1788267115446-gp34fh
                      - generic [ref=f12e322]:
                        - generic [ref=f12e323]: E2E Class 1788267106604
                        - generic [ref=f12e324]: End-to-end test class
                  - cell "1" [ref=f12e325]
                  - cell "1" [ref=f12e327]
                  - cell "0" [ref=f12e329]
                  - cell "0" [ref=f12e331]
                  - cell "0" [ref=f12e333]
                  - cell [ref=f12e335]:
                    - generic [ref=f12e336]:
                      - generic [ref=f12e337]:
                        - button [ref=f12e338] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f12e341]:
                        - button [ref=f12e342] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e345]:
                        - button [ref=f12e346] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e350]:
                        - button [ref=f12e351] [cursor=pointer]
                        - text: Delete
                - row [ref=f12e355]:
                  - cell [ref=f12e356]:
                    - button [ref=f12e357] [cursor=pointer]
                  - cell [ref=f12e358]:
                    - link "Class 10 Opt Maths, Economics" [ref=f12e359] [cursor=pointer]:
                      - /url: /admin/1788248155003-n9l0gn
                      - generic [ref=f12e360]:
                        - generic [ref=f12e361]: Class 10
                        - generic [ref=f12e362]: Opt Maths, Economics
                  - cell "2" [ref=f12e363]
                  - cell "0" [ref=f12e365]
                  - cell "0" [ref=f12e367]
                  - cell "0" [ref=f12e369]
                  - cell "0" [ref=f12e371]
                  - cell [ref=f12e373]:
                    - generic [ref=f12e374]:
                      - generic [ref=f12e375]:
                        - button [ref=f12e376] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f12e379]:
                        - button [ref=f12e380] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e383]:
                        - button [ref=f12e384] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e388]:
                        - button [ref=f12e389] [cursor=pointer]
                        - text: Delete
                - row [ref=f12e393]:
                  - cell [ref=f12e394]:
                    - button [ref=f12e395] [cursor=pointer]
                  - cell [ref=f12e396]:
                    - link "Class 11 Science, Management, Humanities" [ref=f12e397] [cursor=pointer]:
                      - /url: /admin/class-11
                      - generic [ref=f12e398]:
                        - generic [ref=f12e399]: Class 11
                        - generic [ref=f12e400]: Science, Management, Humanities
                  - cell "2" [ref=f12e401]
                  - cell "5" [ref=f12e403]
                  - cell "7" [ref=f12e405]
                  - cell "7" [ref=f12e407]
                  - cell "4" [ref=f12e409]
                  - cell [ref=f12e411]:
                    - generic [ref=f12e412]:
                      - generic [ref=f12e413]:
                        - button [ref=f12e414] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f12e417]:
                        - button [ref=f12e418] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f12e421]:
                        - button [ref=f12e422] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f12e426]:
                        - button [ref=f12e427] [cursor=pointer]
                        - text: Delete
  - button "Open Next.js Dev Tools" [ref=f12e436] [cursor=pointer]
  - alert [ref=f12e440]
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | const BASE = "http://localhost:3000";
  4   | const wait = (page: import("@playwright/test").Page, ms: number) => page.waitForTimeout(ms);
  5   | 
  6   | async function login(page: import("@playwright/test").Page) {
  7   |   await page.goto(`${BASE}/admin/login`);
  8   |   await page.waitForLoadState("networkidle");
  9   |   await page.locator('input[type="password"]').first().fill("admin123");
  10  |   await page.locator('button:has-text("Sign In")').click();
  11  |   await page.waitForTimeout(3000);
  12  |   if (page.url().includes("/login")) {
  13  |     await page.reload();
  14  |     await page.waitForLoadState("networkidle");
  15  |     await page.waitForTimeout(2000);
  16  |   }
  17  | }
  18  | 
  19  | // ═══════════════════════════════════════════════════
  20  | // TEST 1: Reorder persists after page refresh
  21  | // ═══════════════════════════════════════════════════
  22  | test("REORDER persists after refresh", async ({ page }) => {
  23  |   await login(page);
  24  |   await wait(page, 2000);
  25  | 
  26  |   const rows = page.locator("table tbody tr");
  27  |   const count = await rows.count();
  28  |   expect(count).toBeGreaterThan(1);
  29  | 
  30  |   // Get ALL class names in current order
  31  |   const getOrder = async () => {
  32  |     const n: string[] = [];
  33  |     const c = await rows.count();
  34  |     for (let i = 0; i < c; i++) {
  35  |       n.push((await rows.nth(i).locator("td").nth(1).textContent())?.trim() || "");
  36  |     }
  37  |     return n;
  38  |   };
  39  | 
  40  |   const before = await getOrder();
  41  |   console.log("Before:", before);
  42  | 
  43  |   // Find last row that has an up arrow (pos > 0) — click up to swap it
  44  |   for (let i = count - 1; i >= 0; i--) {
  45  |     const upBtn = rows.nth(i).locator("td").last().locator("button").first();
  46  |     if (await upBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
  47  |       // Check if it's actually the up button (ChevronUp)
  48  |       const svg = upBtn.locator("svg");
  49  |       if (await svg.count() > 0) {
  50  |         await upBtn.click();
  51  |         await wait(page, 2000);
  52  |         break;
  53  |       }
  54  |     }
  55  |   }
  56  | 
  57  |   const after = await getOrder();
  58  |   console.log("After:", after);
  59  |   expect(after).not.toEqual(before);
  60  | 
  61  |   // REFRESH
  62  |   await page.reload();
  63  |   await page.waitForLoadState("networkidle");
  64  |   await wait(page, 3000);
  65  | 
  66  |   const afterRefresh = await getOrder();
  67  |   console.log("After refresh:", afterRefresh);
> 68  |   expect(afterRefresh).toEqual(after);
      |                        ^ Error: expect(received).toEqual(expected) // deep equality
  69  |   console.log("✅ Reorder persists after page refresh!");
  70  | 
  71  |   // Swap back: find the moved row and click down
  72  |   for (let i = 0; i < afterRefresh.length; i++) {
  73  |     if (afterRefresh[i] !== before[i]) {
  74  |       const downBtn = rows.nth(i).locator("td").last().locator("button").nth(1);
  75  |       if (await downBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
  76  |         await downBtn.click();
  77  |         await wait(page, 1000);
  78  |         break;
  79  |       }
  80  |     }
  81  |   }
  82  | });
  83  | 
  84  | // ═══════════════════════════════════════════════════
  85  | // TEST 2: Create + Edit persists after refresh
  86  | // ═══════════════════════════════════════════════════
  87  | test("CREATE+EDIT persists after refresh", async ({ page }) => {
  88  |   await login(page);
  89  |   await wait(page, 2000);
  90  | 
  91  |   // Create
  92  |   await page.locator('button:has-text("New Class")').first().click();
  93  |   await wait(page, 800);
  94  |   const dialog = page.locator('.md-dialog');
  95  |   await expect(dialog).toBeVisible({ timeout: 5000 });
  96  |   await dialog.locator('input').nth(0).fill("PersistTest");
  97  |   await dialog.locator('input').nth(1).fill("to be edited");
  98  |   await dialog.locator('button:has-text("Save")').click();
  99  |   await wait(page, 2000);
  100 |   await expect(page.locator('td:has-text("PersistTest")').first()).toBeVisible({ timeout: 10000 });
  101 | 
  102 |   // Edit it
  103 |   const row = page.locator('tr:has(td:has-text("PersistTest"))').first();
  104 |   const editBtn = row.locator('button').filter({ has: page.locator('.lucide-pencil') }).first();
  105 |   await editBtn.click();
  106 |   await wait(page, 800);
  107 |   const editDialog = page.locator('.md-dialog');
  108 |   await expect(editDialog).toBeVisible({ timeout: 5000 });
  109 |   const nameInput = editDialog.locator('input').nth(0);
  110 |   await nameInput.clear();
  111 |   await nameInput.fill("Persist-EDITED");
  112 |   await editDialog.locator('button:has-text("Save")').click();
  113 |   await wait(page, 2000);
  114 |   await expect(page.locator('td:has-text("Persist-EDITED")').first()).toBeVisible({ timeout: 10000 });
  115 | 
  116 |   // REFRESH
  117 |   await page.reload();
  118 |   await page.waitForLoadState("networkidle");
  119 |   await wait(page, 3000);
  120 | 
  121 |   await expect(page.locator('td:has-text("Persist-EDITED")').first()).toBeVisible({ timeout: 10000 });
  122 |   console.log("✅ Edit persists after refresh!");
  123 | 
  124 |   // Cleanup
  125 |   const editedRow = page.locator('tr:has(td:has-text("Persist-EDITED"))').first();
  126 |   const delBtn = editedRow.locator('button').filter({ has: page.locator('.lucide-trash-2') }).first();
  127 |   await delBtn.click();
  128 |   await wait(page, 500);
  129 |   const confirmBtn = page.locator('.md-dialog button:has-text("Delete")').last();
  130 |   if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  131 |     await confirmBtn.click();
  132 |     await wait(page, 1500);
  133 |   }
  134 | });
  135 | 
  136 | // ═══════════════════════════════════════════════════
  137 | // TEST 3: Delete persists after refresh
  138 | // ═══════════════════════════════════════════════════
  139 | test("DELETE persists after refresh", async ({ page }) => {
  140 |   await login(page);
  141 |   await wait(page, 2000);
  142 | 
  143 |   // Create
  144 |   await page.locator('button:has-text("New Class")').first().click();
  145 |   await wait(page, 800);
  146 |   const dialog = page.locator('.md-dialog');
  147 |   await expect(dialog).toBeVisible({ timeout: 5000 });
  148 |   await dialog.locator('input').nth(0).fill("DeleteTest");
  149 |   await dialog.locator('input').nth(1).fill("will be deleted");
  150 |   await dialog.locator('button:has-text("Save")').click();
  151 |   await wait(page, 2000);
  152 |   await expect(page.locator('td:has-text("DeleteTest")').first()).toBeVisible({ timeout: 10000 });
  153 | 
  154 |   // Delete it
  155 |   const row = page.locator('tr:has(td:has-text("DeleteTest"))').first();
  156 |   const delBtn = row.locator('button').filter({ has: page.locator('.lucide-trash-2') }).first();
  157 |   await delBtn.click();
  158 |   await wait(page, 500);
  159 |   const confirmBtn = page.locator('.md-dialog button:has-text("Delete")').last();
  160 |   if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  161 |     await confirmBtn.click();
  162 |     await wait(page, 2000);
  163 |   }
  164 |   const stillExists = await page.locator('td:has-text("DeleteTest")').first().isVisible({ timeout: 3000 }).catch(() => false);
  165 |   expect(stillExists).toBe(false);
  166 | 
  167 |   // REFRESH
  168 |   await page.reload();
```