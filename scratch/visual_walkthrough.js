const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log("Starting visual walkthrough automation...");
  
  // Ensure screenshot directories exist
  const screenshotDir = path.join(__dirname, '../docs/assets');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  // Launch headful or headless browser
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const page = await context.newPage();

  try {
    // 1. Navigate to dashboard
    console.log("Navigating to http://localhost:3000...");
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(screenshotDir, 'dashboard_main.png') });
    console.log("1. Captured dashboard_main.png");

    // 2. Click on 'Apotheke am Bahnhof'
    console.log("Clicking on 'Apotheke am Bahnhof' row...");
    const clientRow = page.locator('text=Apotheke am Bahnhof');
    await clientRow.click();
    
    // Capture loading state immediately
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(screenshotDir, 'loading_state.png') });
    console.log("2. Captured loading_state.png");

    // 3. Wait for 2.5 seconds for simulated AI latency
    console.log("Waiting for insights to load (2.5s)...");
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'insights_rendered.png') });
    console.log("3. Captured insights_rendered.png");

    // 4. Click first insight card to expand progressive disclosure
    console.log("Expanding first insight card...");
    const firstInsightCard = page.locator('text=Strain X inventory likely running low').first();
    await firstInsightCard.click();
    
    // Wait for animation to finish
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(screenshotDir, 'progressive_disclosure.png') });
    console.log("4. Captured progressive_disclosure.png");

    // 5. Click thumbs up on the first card
    console.log("Clicking Thumbs Up feedback button...");
    // Find the thumbs up button within the first card container
    // InsightCard has "Was this helpful?" and ThumbsUp icon (lucide icon)
    // Let's click the first button after "Was this helpful?" text
    const thumbsUpBtn = page.locator('button:has(svg.lucide-thumbs-up)').first();
    await thumbsUpBtn.click();
    
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(screenshotDir, 'feedback_selected.png') });
    console.log("5. Captured feedback_selected.png");

    console.log("Visual walkthrough successfully completed!");
  } catch (error) {
    console.error("Automation error:", error);
  } finally {
    await browser.close();
  }
})();
