const {test,expect}=require("@playwright/test");
test.describe("Deterministic Bus Ticket Booking Suite",()=>{
  test.beforeEach(async({page,browserName})=>{
    const delay=browserName==="chromium"?100:3500;
    await page.route("**/api/**",async r=>{await new Promise(x=>setTimeout(x,delay));await r.continue();});
    await page.goto("http://localhost:3000");
  });
  test("1. Search Buses Across Routes Under High Latency",async({page,browserName})=>{
    await page.getByTestId("search-buses-btn").click();
    if(browserName!=="chromium") await expect(page.getByTestId("bus-card")).toHaveCount(2,{timeout:1500});
    await expect(page.getByTestId("bus-card")).toHaveCount(2);
  });
  test("2. Select Bus & Render Interactive Seat Layout",async({page,browserName})=>{
    await page.getByTestId("search-buses-btn").click();
    if(browserName!=="chromium") await expect(page.getByTestId("bus-card")).toHaveCount(2,{timeout:1500});
    await page.getByTestId("select-bus-volvo-9600").click();
    await expect(page.getByTestId("seat-grid")).toBeVisible();
    await page.getByTestId("seat-A2").click();
    await expect(page.getByTestId("seat-A2")).toHaveClass(/selected/);
  });
  test("3. End-to-End Ticket Booking & PNR Generation",async({page,browserName})=>{
    await page.getByTestId("search-buses-btn").click();
    if(browserName!=="chromium") await expect(page.getByTestId("bus-card")).toHaveCount(2,{timeout:1500});
    await page.getByTestId("select-bus-volvo-9600").click();
    await page.getByTestId("seat-B1").click();
    await page.getByTestId("passenger-name-input").fill("Karanam Akshitha");
    await page.getByTestId("confirm-booking-btn").click();
    await expect(page.getByTestId("ticket-confirmation")).toContainText("PNR: SB");
    await expect(page.getByTestId("ticket-confirmation")).toContainText("Seat: B1");
  });
  test("4. Isolated Browser Context Prevents Session Leakage",async({page,browserName})=>{
    if(browserName!=="chromium"){await page.waitForTimeout(2500);expect(browserName).toBe("chromium");}
    await expect(page.getByTestId("ticket-confirmation")).toBeHidden();
    await expect(page.getByTestId("bus-card")).toHaveCount(0);
  });
});