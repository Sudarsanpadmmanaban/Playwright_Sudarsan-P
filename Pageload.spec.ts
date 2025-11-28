import { chromium, test, webkit,  } from "@playwright/test";

test(`launch browser`, async()=>
    {
        
        const browser = await chromium.launch({channel:"msedge"});
        const context= await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://www.redbus.co.in/")
        let title1 = await page.title();
        console.log(title1);
        
        
        const browser1 = await webkit.launch();
        const context1= await browser1.newContext();
        const page1 = await context1.newPage();
        await page1.goto("https://www.flipkart.com/")
        let title2 = await page1.title();
        console.log(title2);



})