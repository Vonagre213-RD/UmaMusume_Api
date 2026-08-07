import type { Locator } from "playwright";

export async function getElementDescription(element: Locator): Promise<string[]> {


    let fullDescription: string[] = []
    const mainDescription = await element.evaluate(p => Array.from(p.childNodes)
        .filter(n => {

            if (n.nodeType === n.TEXT_NODE) {

                return n.textContent
            }
            if (n.nodeName === "A") {
                return n.textContent
            }
        })
        .map(n => n.textContent?.replace(" - ", "").replace(/^\,/, "")).join("").trim())


    fullDescription.push(mainDescription)

    const hasSubElements = await element.locator("ul").first().isVisible({ timeout: 5000 })


    if (hasSubElements) {
        const ulElement = element.locator("> ul").first()
        const listElements = await ulElement.locator("li").all()

        const description: string[] = []

        for (const li of listElements) {

            const text = await getElementDescription(li)
            description.push(...text)
        }

        fullDescription.push(...description)
    }

    const sanitizedDescription = new Set(fullDescription)
    return Array.from(sanitizedDescription)

}
