import { expect, test } from "@playwright/test";

test("the homepage and 404 work without WebGL on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/#selected-work$/);
  await expect(page.getByRole("heading", { level: 3 }).first()).toHaveText("Fraud Investigation Agent");
  await expect(page.getByRole("link", { name: "Email me" })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);

  const response = await page.goto("/missing");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Return to home" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("quick view traps keyboard focus and returns it after Escape", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open quick view for Fraud Investigation Agent" });
  await trigger.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Fraud Investigation Agent" });
  const first = dialog.getByRole("button", { name: "Close project quick view" });
  const last = dialog.getByRole("button", { name: "Close", exact: true });

  await expect(first).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(last).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("link", { name: "Read the full case study" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("capabilities link to the named project, which has a share image", async ({ page, request }) => {
  await page.goto("/");
  const capabilities = page.locator("#capabilities");
  await capabilities.getByRole("link", { name: "Phishing URL Detection" }).click();
  await expect(page).toHaveURL(/\/projects\/phishing-url-detection$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Phishing URL Detection");
  await expect(page.getByRole("heading", { name: "Scope and limitations" })).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/share\/phishing-url-detection$/);
  const share = await request.get("/share/phishing-url-detection");
  expect(share.ok()).toBeTruthy();
  expect(share.headers()["content-type"]).toContain("image/png");
});

test("the hero links to a printable résumé with case studies", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View résumé" }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nikhil Chhetri");
  await expect(page.getByRole("link", { name: "Scaling Lunch Rush" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Print or save PDF" })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("navigation", { name: "Résumé actions" })).toBeHidden();
});

test("featured projects have visuals and the résumé downloads as a PDF", async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const cards = page.locator("#selected-work article");
  await expect(cards.locator("h3")).toHaveText([
    "Fraud Investigation Agent", "NAVIGEN", "MeetingMind", "Phishing URL Detection", "Scaling Lunch Rush",
  ]);
  await expect(cards.locator("figure")).toHaveCount(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.goto("/resume");
  const download = page.getByRole("link", { name: "Download résumé PDF" });
  await expect(download).toHaveAttribute("download", "");
  const pdf = await request.get((await download.getAttribute("href"))!);
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("project galleries, theme and playground work without WebGL", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle light and dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const fraud = page.locator("#fraud-investigation-agent");
  await fraud.getByRole("button", { name: "Dashboard" }).click();
  await expect(fraud.getByRole("img", {name: /dashboard showing/})).toBeVisible();
  await page.getByRole("link", { name: /Open engineering playground/ }).click();
  await expect(page).toHaveURL(/\/lab$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "NAVIGEN" }).click();
  await expect(page.getByRole("heading", { name: "NAVIGEN" })).toBeVisible();
  await expect(page.getByRole("img", {name: /Rover concept/})).toBeVisible();
  await expect(page.getByRole("link", {name: /Read the case study/})).toHaveAttribute("href", "/projects/navigen");
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("the current AI engineering internship appears on the timeline and résumé", async ({ page }) => {
  for (const path of ["/", "/resume"]) {
    await page.goto(path);
    const area = page.locator(path === "/" ? "#experience" : "main");
    await expect(area.getByRole("heading", { name: "AI Engineer", exact: true })).toBeVisible();
    await expect(area).toContainText(/Imaginext Innovations Private Limited/i);
    await expect(area).toContainText(/Internship/i);
    await expect(area).toContainText("Dec 2026 – Present");
  }
});

test("recruiter view and interactive demos work on a phone without WebGL", async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("link",{name:"Recruiter view"}).click();
  await expect(page.locator("article")).toHaveCount(3);
  await page.getByRole("link",{name:/Try demo/}).first().click();
  const button=(name:string)=>page.getByRole("button",{name,exact:true});
  await page.getByRole("button",{name:/Device/}).click();
  await expect(page.getByText(/Four accounts share/)).toBeVisible();
  await button("Escalate for review").click();
  await expect(page.getByText(/warrant a human review/)).toBeVisible();
  await button("Phishing URL Detection").click();
  await expect(page.getByText("0.21% phishing score")).toBeVisible();
  await button("Trailing slash").click();
  await expect(page.getByText("100.00% phishing score")).toBeVisible();
  await button("MeetingMind").click();
  await button("Extract notes").click();
  await expect(page.getByText("Conflict with #06")).toBeVisible();
  await button("Flag for follow-up").click();
  await expect(page.getByText(/Review recorded locally/)).toBeVisible();
  await button("Scaling Lunch Rush").click();
  await button("Overload").click();
  await expect(page.getByText(/150 requests\/sec above capacity/)).toBeVisible();
  await button("NAVIGEN").click();
  const map=page.getByRole("group",{name:/Rover map/});
  await map.press("ArrowLeft");
  await expect(page.getByText(/Obstacle detected/)).toBeVisible();
  for(let i=0;i<6;i++)await map.press("ArrowUp");
  for(let i=0;i<8;i++)await map.press("ArrowRight");
  await expect(page.getByText(/Beacon reached/)).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.reload();
  await expect(page.getByRole("heading",{name:"NAVIGEN"})).toBeVisible();
});

test("guide links grounded answers to interactive diagrams and handles unknowns",async({page})=>{
 await page.goto("/");
 await page.getByRole("button",{name:"Ask Nikhil AI"}).click();
 const panel=page.getByRole("dialog",{name:"Ask Nikhil AI"});
 await panel.getByRole("button",{name:/Explain the fraud/}).click();
 await expect(panel.getByText(/React → FastAPI/)).toBeVisible();
 const input=panel.getByRole("textbox");
 await input.fill("What are its limitations?");
 await input.press("Enter");
 await expect(panel.getByText(/defaults to a graph simulator/)).toBeVisible();
 await input.fill("What is the weather?");
 await input.press("Enter");
 await expect(panel.getByText(/verified answer/)).toBeVisible();
 await panel.getByRole("link",{name:/Architecture/}).first().click();
 await expect(page).toHaveURL(/fraud-investigation-agent#architecture$/);
 await page.getByRole("button",{name:/Graph lookup/}).click();
 await expect(page.getByText("4 accounts · 1 emulator")).toBeVisible();
 await page.getByRole("button",{name:"Next step"}).click();
 await expect(page.getByText("Review the shared device ring")).toBeVisible();
});

test("mobile project comparison, QR and architecture fit without WebGL",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/explore");
 await expect(page.getByRole("link",{name:/Download QR/})).toHaveAttribute("href",/^data:image\/png/);
 await page.getByRole("link",{name:/Compare projects/}).click();
 await page.getByRole("combobox").first().selectOption("2");
 await expect(page.getByRole("link",{name:/MeetingMind/})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await page.goto("/projects/navigen");
 await page.getByRole("button",{name:/ESP32/}).click();
 await expect(page.getByText("Motor update",{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("hiring studio matches evidence and drafts interview requests",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/studio");
 await page.getByRole("button",{name:"Try sample role"}).click();
 await expect(page.getByText("3 of 4 recognized tools in project stacks")).toBeVisible();
 await expect(page.getByText(/Ask about · AWS/)).toBeVisible();
 await page.getByRole("button",{name:"Generate interview brief"}).click();
 await expect(page.getByText(/separate risk scoring/)).toBeVisible();
 await page.locator('input[type=datetime-local]').fill("2099-04-20T12:00");
 await expect(page.getByRole("link",{name:/Draft interview/})).toHaveAttribute("href",/^mailto:/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await page.goto("/projects/phishing-url-detection");
 await page.getByRole("button",{name:"External URLs"}).click();
 await expect(page.getByText("55.014% accuracy")).toBeVisible();
 await expect(page.getByRole("link",{name:/Download case study/})).toHaveAttribute("download",/\.txt$/);
});

test("role priority, preferences, guide benchmark and autonomous navigation",async({page})=>{
 await page.goto("/");
 await page.locator("#selected-work").getByRole("button",{name:"Robotics",exact:true}).click();
 await expect(page.getByRole("heading",{level:3}).first()).toHaveText("NAVIGEN");
 await page.goto("/explore");
 await page.getByRole("button",{name:"lightweight",exact:true}).click();
 await page.getByRole("button",{name:"Run benchmark"}).click();
 await expect(page.getByText(/Portfolio assistant · .*correct/)).toBeVisible();
 await page.goto("/lab?project=navigen");
 await expect(page.locator("html")).toHaveAttribute("data-mode","lightweight");
 await page.getByRole("button",{name:"Autopilot",exact:true}).click();
 await expect(page.getByText(/Shortest path · .* moves/)).toBeVisible();
 await expect(page.getByText(/Beacon reached!/)).toBeVisible({timeout:15000});
});

test("AI experiments and the Hindi guide work on mobile",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/lab?project=ai");
 const button=(name:string)=>page.getByRole("button",{name,exact:true});
 await expect(page.getByText(/50.0% · Pass/)).toBeVisible();
 await page.getByRole("slider").first().fill("100");
 await expect(page.getByText(/88.1% · Flag/)).toBeVisible();
 await button("Embeddings").click();
 await page.getByLabel("Phrase B").fill("rover camera navigation");
 await expect(page.getByRole("heading",{name:"1.000"})).toBeVisible();
 await button("RAG pipeline").click();
 await button("Compose").click();
 await expect(page.getByRole("link",{name:/Inspect source/})).toHaveAttribute("href","/projects/navigen");
 await button("Token costs").click();
 await expect(page.getByText("$2.0000")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await button("Ask Nikhil AI").click();await button("हिन्दी").click();
 await page.getByRole("button",{name:/रोवर के बारे/}).click();
 await expect(page.getByText(/नेविगेशन का नेतृत्व/)).toBeVisible();
});
test("obstacle editing, parking, replay and restoration",async({page})=>{
 await page.goto("/lab?project=navigen");
 const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
 await click("Edit obstacles");
 await page.getByRole("button",{name:/Tile 46 /}).click();
 await click("Finish editing");
 await click("Drive up");
 await expect(page.getByText(/Obstacle detected/)).toBeVisible();
 await click("Restore map");await click("Drive up");await click("Replay mission");
 await expect(page.getByText(/Replay complete/)).toBeVisible();
 await click("Parking challenge");await click("Autopilot");
 await expect(page.getByText(/Parked in the bay/)).toBeVisible({timeout:16000});
});
test("homepage tour and downloadable evidence",async({page,request})=>{
 await page.goto("/");
 await page.getByRole("button",{name:"30-second tour"}).click();
 const dialog=page.getByRole("dialog",{name:"Portfolio tour"});
 await dialog.getByRole("button",{name:"2",exact:true}).click();
 await expect(dialog.getByRole("link")).toHaveAttribute("href","/lab?project=navigen");
 await page.goto("/projects/meeting-mind");
 await page.getByRole("button",{name:"Simple baseline"}).click();
 await expect(page.getByText(/Automatic task creation/)).toBeVisible();
 const url=await page.getByRole("link",{name:/Get PDF/}).getAttribute("href");
 const pdf=await request.get(url!);
 expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
