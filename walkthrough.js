const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function run() {
  console.log('Starting visual walkthrough...');
  const artifactDir = '/Users/Hamid/.gemini/antigravity/brain/a8f115aa-4ca8-4c96-93dc-10ae1d0f9c12';
  
  if (!fs.existsSync(artifactDir)) {
    fs.mkdirSync(artifactDir, { recursive: true });
  }

  // Launch the browser
  const browser = await chromium.launch({
    headless: true,
  });
  
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  
  const page = await context.newPage();
  
  try {
    // 1. Navigate to http://localhost:3000
    console.log('Navigating to http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    
    // 2. Wait for the page to load & verify content
    console.log('Waiting for CRM dashboard to load...');
    await page.waitForSelector('text=PharmaConnect CRM');
    await page.waitForSelector('text=Apotheke am Bahnhof');
    
    // Take screenshot 1: Dashboard loaded
    const step1Path = path.join(artifactDir, 'step1_dashboard.png');
    await page.screenshot({ path: step1Path });
    console.log(`Saved screenshot 1 to: ${step1Path}`);
    
    // 3. Click on the table row for 'Apotheke am Bahnhof'
    console.log("Clicking table row for 'Apotheke am Bahnhof'...");
    // Find the row containing 'Apotheke am Bahnhof'
    const row = page.locator('tr:has-text("Apotheke am Bahnhof")');
    await row.click();
    
    // 4. Take screenshot 2 immediately after clicking to capture the loading state
    const step2Path = path.join(artifactDir, 'step2_loading.png');
    await page.screenshot({ path: step2Path });
    console.log(`Saved screenshot 2 (loading) to: ${step2Path}`);
    
    // 5. Wait for 2.5 seconds (simulated latency to complete and insights to load)
    console.log('Waiting 2.5 seconds for insights to load...');
    await page.waitForTimeout(2500);
    
    // 6. Take screenshot 3 to verify 3 actionable insights in sidebar
    await page.waitForSelector('text=Sales Insights Copilot');
    await page.waitForSelector('text=Strain X inventory likely running low');
    
    const step3Path = path.join(artifactDir, 'step3_insights.png');
    await page.screenshot({ path: step3Path });
    console.log(`Saved screenshot 3 (insights loaded) to: ${step3Path}`);
    
    // 7. Find first insight card and click to expand
    console.log('Expanding the first insight card...');
    const firstInsightCard = page.locator('div:has-text("Strain X inventory likely running low")').first();
    // Click header of the first insight card (the element containing the title)
    await firstInsightCard.locator('p:has-text("Strain X inventory likely running low")').click();
    
    // 8. Wait 500ms
    await page.waitForTimeout(500);
    
    // Take screenshot 4 to capture progressive disclosure element (mini-chart)
    const step4Path = path.join(artifactDir, 'step4_expanded.png');
    await page.screenshot({ path: step4Path });
    console.log(`Saved screenshot 4 (expanded card) to: ${step4Path}`);
    
    // 9. Find Thumbs Up feedback button on the first insight card and click it
    console.log('Clicking Thumbs Up feedback button...');
    const thumbsUpButton = firstInsightCard.locator('button').filter({ has: page.locator('svg.lucide-thumbs-up') }).first();
    await thumbsUpButton.click();
    
    // 10. Wait 500ms for active styling transition
    await page.waitForTimeout(500);
    
    // Take final screenshot 5 showing selected thumbs-up feedback state
    const step5Path = path.join(artifactDir, 'step5_feedback.png');
    await page.screenshot({ path: step5Path });
    console.log(`Saved screenshot 5 (feedback submitted) to: ${step5Path}`);
    
    console.log('Walkthrough completed successfully!');
  } catch (error) {
    console.error('Walkthrough failed:', error);
  } finally {
    await browser.close();
  }
}

run();
