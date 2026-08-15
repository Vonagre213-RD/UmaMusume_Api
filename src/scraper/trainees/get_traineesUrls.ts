import { chromium } from "playwright";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASE_URL } from "../../variables/globals.js";

export async function getTraineesUrls() {
    const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless });
    const page = await browser.newPage();

    await page.goto(`${BASE_URL}/Game:List_of_Trainees`);

    const trElements = page.locator("table > tbody > tr");

    const urls = await trElements.evaluateAll((trElements) => {
        return trElements.map((tr) => {
            const tdElements = tr.querySelectorAll("td")

            return tdElements[1]!.querySelector("a")!.getAttribute("href")

        });
    });


    console.log(urls)

    return urls
}
