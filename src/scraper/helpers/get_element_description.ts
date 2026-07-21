import type { Locator } from "playwright";

export async function get_element_description(element: Locator): Promise<string[]> {


    let full_description: string[] = []
    const main_description = await element.evaluate(p => Array.from(p.childNodes)
        .filter(n => {

            if (n.nodeType === n.TEXT_NODE) {

                return n.textContent
            }
            if (n.nodeName === "A") {
                return n.textContent
            }
        })
        .map(n => n.textContent?.replace(" - ", "").replace(/^\,/, "")).join("").trim())


    full_description.push(main_description)

    const has_sub_elements = await element.locator("ul").first().isVisible({ timeout: 5000 })


    if (has_sub_elements) {
        const ul_element = element.locator("> ul").first()
        const list_elements = await ul_element.locator("li").all()

        const description: string[] = []

        for (const li of list_elements) {

            const text = await get_element_description(li)
            description.push(...text)
        }

        full_description.push(...description)
    }

    const sanitized_description = new Set(full_description)
    return Array.from(sanitized_description)

}
