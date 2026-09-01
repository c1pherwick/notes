# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/persist.spec.ts >> DELETE persists after refresh
- Location: tests/persist.spec.ts:139:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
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
          - link "DeleteTest 0" [ref=f6e39] [cursor=pointer]:
            - /url: /admin/1788268200278-mklfcq
            - generic [ref=f6e43]: DeleteTest
            - generic [ref=f6e44]: "0"
          - link "Bulk-C 0" [ref=f6e45] [cursor=pointer]:
            - /url: /admin/1788268185770-6a9kci
            - generic [ref=f6e49]: Bulk-C
            - generic [ref=f6e50]: "0"
          - link "E2E Class 1788268151502 1" [ref=f6e51] [cursor=pointer]:
            - /url: /admin/1788268162003-l56b1w
            - generic [ref=f6e55]: E2E Class 1788268151502
            - generic [ref=f6e56]: "1"
          - link "E2E Class 1788267668335 1" [ref=f6e57] [cursor=pointer]:
            - /url: /admin/1788267678440-xlm8vp
            - generic [ref=f6e61]: E2E Class 1788267668335
            - generic [ref=f6e62]: "1"
          - link "Class 12 4" [ref=f6e63] [cursor=pointer]:
            - /url: /admin/class-1788199855
            - generic [ref=f6e67]: Class 12
            - generic [ref=f6e68]: "4"
          - link "E2E Class 1788267520504 1" [ref=f6e69] [cursor=pointer]:
            - /url: /admin/1788267529639-d7rjm3
            - generic [ref=f6e73]: E2E Class 1788267520504
            - generic [ref=f6e74]: "1"
          - link "E2E Class 1788267106604 1" [ref=f6e75] [cursor=pointer]:
            - /url: /admin/1788267115446-gp34fh
            - generic [ref=f6e79]: E2E Class 1788267106604
            - generic [ref=f6e80]: "1"
          - link "Class 10 0" [ref=f6e81] [cursor=pointer]:
            - /url: /admin/1788248155003-n9l0gn
            - generic [ref=f6e85]: Class 10
            - generic [ref=f6e86]: "0"
          - link "Class 11 5" [ref=f6e87] [cursor=pointer]:
            - /url: /admin/class-11
            - generic [ref=f6e91]: Class 11
            - generic [ref=f6e92]: "5"
        - generic [ref=f6e94]:
          - link "View Site" [ref=f6e95] [cursor=pointer]:
            - /url: /
          - button "Dark mode" [ref=f6e100] [cursor=pointer]
    - generic [ref=f6e104]:
      - banner [ref=f6e105]:
        - generic [ref=f6e106]: Dashboard
        - button "Refresh" [ref=f6e107] [cursor=pointer]
        - button "Dark mode" [ref=f6e114] [cursor=pointer]
      - main [ref=f6e118]:
        - generic [ref=f6e119]:
          - status:
            - generic: Class created
          - generic [ref=f6e120]:
            - generic [ref=f6e121]:
              - generic [ref=f6e127]:
                - generic [ref=f6e128]: "9"
                - generic [ref=f6e129]: Classes
              - generic [ref=f6e136]:
                - generic [ref=f6e137]: "10"
                - generic [ref=f6e138]: Streams
              - generic [ref=f6e143]:
                - generic [ref=f6e144]: "13"
                - generic [ref=f6e145]: Subjects
              - generic [ref=f6e151]:
                - generic [ref=f6e152]: "15"
                - generic [ref=f6e153]: Notes
              - generic [ref=f6e159]:
                - generic [ref=f6e160]: "33"
                - generic [ref=f6e161]: Questions
            - generic [ref=f6e162]:
              - textbox "Search classes..." [ref=f6e167]
              - button "New Class" [ref=f6e169] [cursor=pointer]
            - table [ref=f6e172]:
              - rowgroup [ref=f6e173]:
                - row [ref=f6e174]:
                  - columnheader [ref=f6e175]:
                    - button [ref=f6e176] [cursor=pointer]
                  - columnheader "Class" [ref=f6e177]
                  - columnheader "Streams" [ref=f6e178]
                  - columnheader "Subjects" [ref=f6e179]
                  - columnheader "Chapters" [ref=f6e180]
                  - columnheader "Notes" [ref=f6e181]
                  - columnheader "MCQs" [ref=f6e182]
                  - columnheader "Actions" [ref=f6e183]
              - rowgroup [ref=f6e184]:
                - row [ref=f6e185]:
                  - cell [ref=f6e186]:
                    - button [ref=f6e187] [cursor=pointer]
                  - cell [ref=f6e188]:
                    - link "DeleteTest will be deleted" [ref=f6e189] [cursor=pointer]:
                      - /url: /admin/1788268200278-mklfcq
                      - generic [ref=f6e190]:
                        - generic [ref=f6e191]: DeleteTest
                        - generic [ref=f6e192]: will be deleted
                  - cell "0" [ref=f6e193]
                  - cell "0" [ref=f6e195]
                  - cell "0" [ref=f6e197]
                  - cell "0" [ref=f6e199]
                  - cell "0" [ref=f6e201]
                  - cell [ref=f6e203]:
                    - generic [ref=f6e204]:
                      - generic [ref=f6e205]:
                        - button [ref=f6e206] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e209]:
                        - button [ref=f6e210] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e214]:
                        - button [ref=f6e215] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e219]:
                  - cell [ref=f6e220]:
                    - button [ref=f6e221] [cursor=pointer]
                  - cell [ref=f6e222]:
                    - link "Bulk-C Bulk test Bulk-C" [ref=f6e223] [cursor=pointer]:
                      - /url: /admin/1788268185770-6a9kci
                      - generic [ref=f6e224]:
                        - generic [ref=f6e225]: Bulk-C
                        - generic [ref=f6e226]: Bulk test Bulk-C
                  - cell "0" [ref=f6e227]
                  - cell "0" [ref=f6e229]
                  - cell "0" [ref=f6e231]
                  - cell "0" [ref=f6e233]
                  - cell "0" [ref=f6e235]
                  - cell [ref=f6e237]:
                    - generic [ref=f6e238]:
                      - generic [ref=f6e239]:
                        - button [ref=f6e240] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e243]:
                        - button [ref=f6e244] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e248]:
                        - button [ref=f6e249] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e253]:
                  - cell [ref=f6e254]:
                    - button [ref=f6e255] [cursor=pointer]
                  - cell [ref=f6e256]:
                    - link "E2E Class 1788268151502 End-to-end test class" [ref=f6e257] [cursor=pointer]:
                      - /url: /admin/1788268162003-l56b1w
                      - generic [ref=f6e258]:
                        - generic [ref=f6e259]: E2E Class 1788268151502
                        - generic [ref=f6e260]: End-to-end test class
                  - cell "1" [ref=f6e261]
                  - cell "1" [ref=f6e263]
                  - cell "1" [ref=f6e265]
                  - cell "1" [ref=f6e267]
                  - cell "1" [ref=f6e269]
                  - cell [ref=f6e271]:
                    - generic [ref=f6e272]:
                      - generic [ref=f6e273]:
                        - button [ref=f6e274] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e277]:
                        - button [ref=f6e278] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e282]:
                        - button [ref=f6e283] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e287]:
                  - cell [ref=f6e288]:
                    - button [ref=f6e289] [cursor=pointer]
                  - cell [ref=f6e290]:
                    - link "E2E Class 1788267668335 End-to-end test class" [ref=f6e291] [cursor=pointer]:
                      - /url: /admin/1788267678440-xlm8vp
                      - generic [ref=f6e292]:
                        - generic [ref=f6e293]: E2E Class 1788267668335
                        - generic [ref=f6e294]: End-to-end test class
                  - cell "1" [ref=f6e295]
                  - cell "1" [ref=f6e297]
                  - cell "1" [ref=f6e299]
                  - cell "1" [ref=f6e301]
                  - cell "1" [ref=f6e303]
                  - cell [ref=f6e305]:
                    - generic [ref=f6e306]:
                      - generic [ref=f6e307]:
                        - button [ref=f6e308] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e311]:
                        - button [ref=f6e312] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e316]:
                        - button [ref=f6e317] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e321]:
                  - cell [ref=f6e322]:
                    - button [ref=f6e323] [cursor=pointer]
                  - cell [ref=f6e324]:
                    - link "Class 12 Science and Management" [ref=f6e325] [cursor=pointer]:
                      - /url: /admin/class-1788199855
                      - generic [ref=f6e326]:
                        - generic [ref=f6e327]: Class 12
                        - generic [ref=f6e328]: Science and Management
                  - cell "2" [ref=f6e329]
                  - cell "4" [ref=f6e331]
                  - cell "9" [ref=f6e333]
                  - cell "6" [ref=f6e335]
                  - cell "18" [ref=f6e337]
                  - cell [ref=f6e339]:
                    - generic [ref=f6e340]:
                      - generic [ref=f6e341]:
                        - button [ref=f6e342] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e345]:
                        - button [ref=f6e346] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e349]:
                        - button [ref=f6e350] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e354]:
                        - button [ref=f6e355] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e359]:
                  - cell [ref=f6e360]:
                    - button [ref=f6e361] [cursor=pointer]
                  - cell [ref=f6e362]:
                    - link "E2E Class 1788267520504 End-to-end test class" [ref=f6e363] [cursor=pointer]:
                      - /url: /admin/1788267529639-d7rjm3
                      - generic [ref=f6e364]:
                        - generic [ref=f6e365]: E2E Class 1788267520504
                        - generic [ref=f6e366]: End-to-end test class
                  - cell "1" [ref=f6e367]
                  - cell "1" [ref=f6e369]
                  - cell "0" [ref=f6e371]
                  - cell "0" [ref=f6e373]
                  - cell "0" [ref=f6e375]
                  - cell [ref=f6e377]:
                    - generic [ref=f6e378]:
                      - generic [ref=f6e379]:
                        - button [ref=f6e380] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e383]:
                        - button [ref=f6e384] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e387]:
                        - button [ref=f6e388] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e392]:
                        - button [ref=f6e393] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e397]:
                  - cell [ref=f6e398]:
                    - button [ref=f6e399] [cursor=pointer]
                  - cell [ref=f6e400]:
                    - link "E2E Class 1788267106604 End-to-end test class" [ref=f6e401] [cursor=pointer]:
                      - /url: /admin/1788267115446-gp34fh
                      - generic [ref=f6e402]:
                        - generic [ref=f6e403]: E2E Class 1788267106604
                        - generic [ref=f6e404]: End-to-end test class
                  - cell "1" [ref=f6e405]
                  - cell "1" [ref=f6e407]
                  - cell "0" [ref=f6e409]
                  - cell "0" [ref=f6e411]
                  - cell "0" [ref=f6e413]
                  - cell [ref=f6e415]:
                    - generic [ref=f6e416]:
                      - generic [ref=f6e417]:
                        - button [ref=f6e418] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e421]:
                        - button [ref=f6e422] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e425]:
                        - button [ref=f6e426] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e430]:
                        - button [ref=f6e431] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e435]:
                  - cell [ref=f6e436]:
                    - button [ref=f6e437] [cursor=pointer]
                  - cell [ref=f6e438]:
                    - link "Class 10 Opt Maths, Economics" [ref=f6e439] [cursor=pointer]:
                      - /url: /admin/1788248155003-n9l0gn
                      - generic [ref=f6e440]:
                        - generic [ref=f6e441]: Class 10
                        - generic [ref=f6e442]: Opt Maths, Economics
                  - cell "2" [ref=f6e443]
                  - cell "0" [ref=f6e445]
                  - cell "0" [ref=f6e447]
                  - cell "0" [ref=f6e449]
                  - cell "0" [ref=f6e451]
                  - cell [ref=f6e453]:
                    - generic [ref=f6e454]:
                      - generic [ref=f6e455]:
                        - button [ref=f6e456] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e459]:
                        - button [ref=f6e460] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e463]:
                        - button [ref=f6e464] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e468]:
                        - button [ref=f6e469] [cursor=pointer]
                        - text: Delete
                - row [ref=f6e473]:
                  - cell [ref=f6e474]:
                    - button [ref=f6e475] [cursor=pointer]
                  - cell [ref=f6e476]:
                    - link "Class 11 Science, Management, Humanities" [ref=f6e477] [cursor=pointer]:
                      - /url: /admin/class-11
                      - generic [ref=f6e478]:
                        - generic [ref=f6e479]: Class 11
                        - generic [ref=f6e480]: Science, Management, Humanities
                  - cell "2" [ref=f6e481]
                  - cell "5" [ref=f6e483]
                  - cell "7" [ref=f6e485]
                  - cell "7" [ref=f6e487]
                  - cell "4" [ref=f6e489]
                  - cell [ref=f6e491]:
                    - generic [ref=f6e492]:
                      - generic [ref=f6e493]:
                        - button [ref=f6e494] [cursor=pointer]
                        - text: Move up
                      - generic [ref=f6e497]:
                        - button [ref=f6e498] [cursor=pointer]
                        - text: Move down
                      - generic [ref=f6e501]:
                        - button [ref=f6e502] [cursor=pointer]
                        - text: Edit
                      - generic [ref=f6e506]:
                        - button [ref=f6e507] [cursor=pointer]
                        - text: Delete
  - button "Open Next.js Dev Tools" [ref=f6e516] [cursor=pointer]
  - alert [ref=f6e520]
```

# Test source

```ts
  65  | 
  66  |   const afterRefresh = await getOrder();
  67  |   console.log("After refresh:", afterRefresh);
  68  |   expect(afterRefresh).toEqual(after);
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
> 165 |   expect(stillExists).toBe(false);
      |                       ^ Error: expect(received).toBe(expected) // Object.is equality
  166 | 
  167 |   // REFRESH
  168 |   await page.reload();
  169 |   await page.waitForLoadState("networkidle");
  170 |   await wait(page, 3000);
  171 | 
  172 |   const existsAfterRefresh = await page.locator('td:has-text("DeleteTest")').first().isVisible({ timeout: 3000 }).catch(() => false);
  173 |   expect(existsAfterRefresh).toBe(false);
  174 |   console.log("✅ Delete persists after page refresh!");
  175 | });
  176 | 
```