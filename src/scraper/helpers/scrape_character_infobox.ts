import type { Locator, Page } from "playwright";
import { type Character_InfoBox, type infobox_image_entry } from "../../types/models/character.js";
import { create_character_infobox_placeholder } from "./create_character_infobox_placeholder.js";
import { BASE_URL, SELECTORS } from "../../variables/globals.js";
import { type Result, error, ok, parseError } from "../../types/result.js";
import { add_error_to_report } from "../../variables/report.js";



export async function scrape_character_infobox(page: Page): Promise<Result<Character_InfoBox, Error>> {
    try {


        const infobox_element = page.locator(SELECTORS.infobox_table_body)

        const tr_elements = infobox_element.locator("tr")

        const character_infoBox_table = await get_infobox_table_information(tr_elements)

        const infobox = await create_character_infobox(character_infoBox_table, page)

        const infobox_images = await scrape_character_infobox_images(page)
        infobox.infobox_images = infobox_images
        return ok(infobox)
    }
    catch (err) {
        if (err instanceof Error) {
            add_error_to_report("error", "uma_page/scrape_character_infobox.ts", page.url(), error(err))
            return error(err)
        }

        add_error_to_report("error", "uma_page/scrape_character_infobox.ts", page.url(), error(parseError(err)))
        return error(parseError(err))
    }
}

async function scrape_character_infobox_images(page: Page) {

    const infobox = await page.locator(".infobox").first().locator("article.tabber__panel").all()
    const character_infobox_images: infobox_image_entry[] = []

    for (const article of infobox) {

        const name = (await article.locator("a").getAttribute("href"))?.match(/\(([a-zA-Z ]*)\)/)
        const image_url = (await article.locator("img").getAttribute("src"))?.replace(/width=.*/, "width=1080")
        const uma_name = (await page.locator("#firstHeading").innerText()).replaceAll(" ", "_")

        
        if (!name || !image_url || !name[1]) {
            continue;
        }

        character_infobox_images.push(
            {
                name: name[1],
                image_url: `${BASE_URL}${image_url}`,
                image_path: `/infobox_images/${uma_name}/${name[1]}.jpg`
            }
        )

    }

    return character_infobox_images

}
async function create_character_infobox(table: string[][], page: Page) {
    const infobox = create_character_infobox_placeholder();
    for (const row of table) {
        update_character_infobox(infobox, row);
    }

    infobox.title = await get_character_title(page)
    return infobox
}

async function get_character_title(page: Page) {


    const title = page.locator(SELECTORS.character_title_row)

    if (await title.isVisible() == false) {
        return null
    }
    return (await title.innerText()).replaceAll('"', "")
}

function update_character_infobox(infobox: Character_InfoBox, row: string[]) {

    if (row.length < 3 || infobox.profile === null) {

        return
    }

  
    if (row[1] == "three_sizes") {
        const numericThreeSizes = row[2]!.replaceAll(/[a-zA-Z]/g, "").split(" ");

        const bust = Number(numericThreeSizes[0]) ?? null;
        const waist = Number(numericThreeSizes[1]) ?? null;
        const hips = Number(numericThreeSizes[2]) ?? null;

        infobox.profile.three_sizes = { bust, waist, hips };
        return;
    }
    if (row[1] == "height") {
        const numeric_height = row[2]!.replaceAll(/[a-zA-Z]/g, "");
        infobox.profile.height = Number(numeric_height) ?? null;
     
        return;
    }

    if (row[1] == "image_colors") {
        const separated_hex = row[2]!.split(" ").map(c => c.trim()).filter(c => c !== "")
        infobox.profile.image_colors = separated_hex
 
        return;
    }

    if (row[1] == "shoe_size") {
        const shoe_sizes = row[2]!.replaceAll(/[a-zA-Z]/g, "").split(",").map(Number);
        infobox.profile.shoe_size = shoe_sizes ?? null;
   
        return;
    }
    if (row[1] == "solo_song") {
        infobox.profile.solo_song = row[2]!.split(",")

        return;
    }

    infobox[row[0]!][row[1]!] = row[2]

}



export async function get_infobox_table_information(tr_elements: Locator) {

    return await tr_elements.evaluateAll(elements => {
        return elements
            .map((e) => get_element_columns(e as HTMLElement))
            .filter((e) => e !== null);

        function get_element_columns(element: HTMLElement) {
            const columns = element.querySelectorAll("td");
            const section = get_element_section(element).innerText.toLowerCase().trim();

            if (
                section === undefined ||
                columns[0] === undefined ||
                columns[1] === undefined
            ) {
                return null;
            }

            const first_column = columns[0].textContent
                .toLowerCase()
                .replaceAll(" ", "_")
                .replaceAll(/[()]/g, "");

            if (first_column == "solo_song") {

                const songs = []
                const anchors = columns[1].querySelectorAll("a")

                for (const anchor of anchors) {
                    songs.push(anchor.innerText)
                }
                return [section, first_column, songs.join(",")];

            }
            return [section, first_column, columns[1].textContent];
        }

        function get_element_section(element: HTMLElement) {
            let prev = element;
            while (prev) {

                const th = prev.querySelector("th");

                if (th) {
                    break;
                }
                prev = prev.previousElementSibling as HTMLElement;
            }
            return prev;
        }
    })
}
