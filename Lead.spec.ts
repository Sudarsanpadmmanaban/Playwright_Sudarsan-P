import { chromium, test,  } from "@playwright/test";
import { title } from "process";

test(`launch browser`, async()=>
    {
        
        const browser = await chromium.launch({channel: "chrome"});
        const context= await browser.newContext();
        const page = await context.newPage();
        await page.goto("http://leaftaps.com/opentaps/control/main")
        let title1 = await page.title();
        console.log(title1);

        await page.locator(`#username`).fill(`Demosalesmanager`);
        await page.locator(`#password`).fill(`crmsfa`);
        await page.locator(`.decorativeSubmit`).click();
        await page.locator(`//*[@id="button"]/a/img`).click();
        await page.locator(`//a[contains(text(),'Create Lead')]`).click();
        await page.locator(`//input[@id="createLeadForm_companyName"]`).fill(`Test`);
        await page.locator(`//input[@id="createLeadForm_firstName"]`).fill(`Test`);
        await page.locator(`//input[@id="createLeadForm_lastName"]`).fill(`Testing`);
        await page.locator(`//input[@id="createLeadForm_personalTitle"]`).fill(`Test`);
        await page.locator(`//input[@id="createLeadForm_generalProfTitle"]`).fill(`Test`);
        await page.locator(`//input[@id="createLeadForm_annualRevenue"]`).fill(`1000000`);
        await page.locator(`//input[@id="createLeadForm_departmentName"]`).fill(`Playwright`);
        await page.locator(`//input[@id="createLeadForm_primaryPhoneNumber"]`).fill(`1234567743`);
        await page.locator(`//input[@class="smallSubmit"]`).click();
        
         
        try {
            
            let logintitle = await page.title();
            console.log(logintitle);
            let expectedTitle = "Leaftaps - TestLeaf Automation Platform"

            
            if (logintitle === expectedTitle) {
                console.log("Title verification passed!");
            } else {
                console.error(` Title verification failed! Expected: "${expectedTitle}", Found: "${logintitle}"`);
            }
        } catch (error) {
            console.error("Error while verifying title:", error);
        }
    
    
    })