import {chromium} from "playwright"


export default async function create_browser(){

    return await chromium.launch() 

}
