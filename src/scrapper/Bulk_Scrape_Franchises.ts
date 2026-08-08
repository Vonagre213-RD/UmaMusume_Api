import addCharacterTask, { processCharacterTasks } from "../helpers/add_character_task.js";
import optimized_bulkScrapeUmasData from "../scraper/optimized_bulk_umas_data.js";
import { FRANCHISES_DATA, FRANCHISES_URLS, PATHS } from "../variables/globals.js";
import * as fs from "fs/promises"
import chalk from "chalk";
import cliProgres from "cli-progress"
import { CentralizedMultiBar } from "../helpers/classes/centralized_multiBar.js";


const format = `Franchise: {franchise} | Current Url: {current} | Progress: ${chalk.magentaBright('{bar}')} | {percentage}% | {value}/{total} urls`
export const mainFranchisesMultiBar = new CentralizedMultiBar(cliProgres.Presets.shades_classic, format) 
export const franchisesBars = []

export default async function bulkScrapeMainFranchises() {



    for (const franchise of FRANCHISES_URLS) {

        mainFranchisesMultiBar.addBar(franchise.franchise, franchise.original_length, 0, {franchise: franchise.franchise})

        addCharacterTask(optimized_bulkScrapeUmasData(franchise.franchise, franchise.urls, franchise.original_length))

    }

    await processCharacterTasks()


    for (const franchiseData of FRANCHISES_DATA) {

        await fs.writeFile(`${PATHS.umasData}/${franchiseData.franchise}.json`, JSON.stringify(franchiseData.characters))
    }

}




