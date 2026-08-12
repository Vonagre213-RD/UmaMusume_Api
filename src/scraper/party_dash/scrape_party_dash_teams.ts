import { chromium, type Page } from "playwright";
import scrapePartyDashCharacter from "./scrape_party_dash_character.js";
import { isOk, ok, type Result, error, parseError } from "../../types/result.js";
import type { Team } from "../../types/models/party_dash/party_dash.js";
import { TaskProcessor } from "../../helpers/classes/task_processor.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASE_URL } from "../../variables/globals.js";
import { CentralizedMultiBar } from "../../helpers/classes/centralized_multiBar.js";
import cliProgres from "cli-progress"
import { title } from "process";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import chalk from "chalk";




const teamsTitles = [
    "Team Cosmos",
    "Team Freesia",
    "Team Rose",
    "Team Lily",
    "Unlockable Umamusume",
    "Team Iris",
    "Team Geranium",
    "Team Primrose"
];

const teamsTaskProcesor = new TaskProcessor(CONFIGURATION_DATA.config.maxFranchiseScrapperTasks)
const teams: Team[] = []



const format = `Team: {team} | Current Url: {current} | Progress: ${chalk.yellow('{bar}')} | {percentage}% | {value}/{total} urls`

const partyDashTeamsMultibar = new CentralizedMultiBar(cliProgres.Presets.shades_grey, format)

export async function scrapePartyDashTeams(): Promise<Result<Team[], Error>> {
    try {

        const teamsTitlesCopy = [...teamsTitles]

        const taskOnCompleteCallBack = (() => {



            while (teamsTaskProcesor.getActiveTasks() < teamsTaskProcesor.maxTasks && teamsTitlesCopy.length > 0) {
                const teamTitle = teamsTitlesCopy.pop()!

                partyDashTeamsMultibar.addBar(teamTitle, 5, 0, { team: teamTitle, current: "" })

                teamsTaskProcesor.addTask(() => getTeam(teamTitle!), taskOnCompleteCallBack)
            }

        })



        while (teamsTaskProcesor.getActiveTasks() < teamsTaskProcesor.maxTasks && teamsTitlesCopy.length > 0) {
            const teamTitle = teamsTitlesCopy.pop()!

            partyDashTeamsMultibar.addBar(teamTitle, 5, 0, { team: teamTitle, current: "" })

            teamsTaskProcesor.addTask(() => getTeam(teamTitle!), taskOnCompleteCallBack)
        }


        await teamsTaskProcesor.processTasks()

        partyDashTeamsMultibar.stopMultibar()
        partyDashTeamsMultibar.clearBars()

        console.log(chalk.green("[Done] All teams scraped."))
        return ok(teams)

    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/party_dash/scrape_party_dash_teams.ts", "", err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/party_dash/scrape_party_dash_teams.ts", "", Error(String(err)))
        return error(parseError(err))

    }

}


async function getTeam(teamTitle: string): Promise<void> {

    let browser;
    let page;
    let bar;
    try {


        browser = await chromium.launch({ headless: CONFIGURATION_DATA.config.headless })
        page = await browser.newPage()

        await page.goto(`${BASE_URL}/Umamusume:_Pretty_Derby_%E2%80%93_Party_Dash`)

        const teamId = teamTitle.replaceAll(" ", "_")
        const teamNameTitleElement = page.locator(`div:has(> h3#${teamId})`).innerText()

        const paragraphs = await page.locator(`//div[h3[@id='${teamId}']]/following-sibling::p[preceding::h3[1][@id='${teamId}']]`).allInnerTexts()

        const anchorElements = await page.locator(`//div[h3[@id='${teamId}']]/following-sibling::table[preceding::h3[1][@id='${teamId}']]`).locator("tr").nth(1).locator("a").all()

        const urls = await Promise.all(anchorElements.map(async anchor => await anchor.getAttribute("href")))


        const members = []


        for (const url of urls) {
            partyDashTeamsMultibar.updateBarPayload(teamTitle, { team: teamTitle, current: url })

            const character = await scrapePartyDashCharacter(page, url!)

            if (isOk(character)) {
                partyDashTeamsMultibar.incrementBar(teamTitle, 1)

                members.push(character.value)
            }

        }


        let teamStory = null
        let description = paragraphs[0]

        if (paragraphs.length === 2) {

            teamStory = paragraphs[0]
            description = paragraphs[1]!

        }

        const team = {
            name: await teamNameTitleElement,
            teamStory: paragraphs[0]!,
            description: description!,
            members: members
        }

        teams.push(team)

        return
    }
    catch (err) {

    }
    finally {

        if (browser) {
            await browser.close()
        }
        if (page) {
            await page.close()
        }

        if (bar) {
            partyDashTeamsMultibar.stopBar(teamTitle)
        }

    }

}
