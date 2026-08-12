import { chromium, type Page } from "playwright";
import scrapeStory from "./scrape_story.js";
import { scrapePrologueStory } from "./scrape_prologue_story.js";
import { scrapePartyDashMainPage } from "./scrape_party_dash_main_page.js";
import { scrapePartyDashGamemodes } from "./scrape_party_dash_gamemodes.js";
import { scrapePartyDashTeams } from "./scrape_party_dash_teams.js";
import * as sf from "fs"
import * as fs from "fs/promises"
import { PATHS, SELECTORS } from "../../variables/globals.js";
import chalk from "chalk";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { error, parseError } from "../../types/result.js";


export default async function scrapePartyDashInformation() {
    try {

        if(!CONFIGURATION_DATA.scrappingSection.partyDash){
            return
        }

        const browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless })
        const page = await browser.newPage()

        console.log(chalk.cyan("[Party Dash] Scraping main page..."))
        const mainPage = await scrapePartyDashMainPage(page)

        console.log(chalk.cyan("[Party Dash] Scraping stories..."))
        const stories = await getStories(page)

        console.log(chalk.cyan("[Party Dash] Scraping gamemodes..."))
        const gamemodes = await scrapePartyDashGamemodes(page)
        console.log(chalk.green("[Done] Gamemodes scraped."))

        await browser.close()
        await page.close()

        const teams = await scrapePartyDashTeams()

        await fs.writeFile(`${PATHS.partyDashData}/mainPage.json`, JSON.stringify(mainPage, null, 2))
        await fs.writeFile(`${PATHS.partyDashData}/stories.json`, JSON.stringify(stories, null, 2))
        await fs.writeFile(`${PATHS.partyDashData}/gamemodes.json`, JSON.stringify(gamemodes, null, 2))
        await fs.writeFile(`${PATHS.partyDashData}/teams.json`, JSON.stringify(teams, null, 2))

        console.log(chalk.green("[Done] Party Dash data saved."))



    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_party_dash_information.ts", "", err)
            return
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_party_dash_information.ts", "", Error(String(err)))

    }

}


async function getStories(page: Page) {


    const li_elements = await page.locator(SELECTORS.storiesList).locator("li").all()

    const urls = await Promise.all(li_elements.map(async element => element.locator("a").getAttribute('href')))

    const stories = []

    for (const url of urls) {

        if (url!.includes("Prologue")) {
            console.log(chalk.cyan(`[Story] Prologue`))
            const prologue = await scrapePrologueStory(page, url as string)
            stories.push(prologue)
            continue
        }

        console.log(chalk.cyan(`[Story] ${url}`))
        const story = await scrapeStory(page, url as string)


        stories.push(story)
    }


    return stories

}
