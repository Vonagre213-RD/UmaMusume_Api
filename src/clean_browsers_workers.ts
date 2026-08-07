import type { Browser } from "playwright";
import { BROWSER_WORKERS, CHARACTER_TASKS } from "./variables/globals.js";



export async function cleanBrowsersWorkers(){


    await Promise.all([...BROWSER_WORKERS].map(b => (b as Browser).close()))
    BROWSER_WORKERS.clear()
    CHARACTER_TASKS.clear()

}
