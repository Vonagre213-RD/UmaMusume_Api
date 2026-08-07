import {chromium, type Browser} from "playwright"


export default async function createBrowser(): Promise<Browser> {

    return await chromium.launch() 

}
