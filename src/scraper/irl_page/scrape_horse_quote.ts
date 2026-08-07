import type { Page } from "playwright";
import { type IrlHorseQuote } from "../../types/models/irl_page/irl_page.js"
import { type Result, ok, error, parseError } from "../../types/result.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";
import { REGEX, SELECTORS } from "../../variables/globals.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";


export default async function scrapeHorseQuote(page: Page): Promise<Result<IrlHorseQuote, Error>> {

    try {

        const hasSection = await page.locator(SELECTORS.irlIntroductionParagraph).locator(`${SELECTORS.sectionHasContent}`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

        if (!hasSection) {
            throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseQuote.ts', 'warning', page.url(), "section not found")
        }

        const hasStilizedQuote = await page.locator(SELECTORS.irlQuoteContent).isVisible({ timeout: 3000 })

        if (!hasStilizedQuote) {


            const hasQuoteRawText = await page.locator(SELECTORS.quoteInfoboxBlockquote).isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime })

            if (!hasQuoteRawText) {
                throw new ReportError('section not found', 'src/scraper/irl_page/scrapeHorseQuote.ts', 'warning', page.url(), "Quote doesn't has raw text")
            }


            const quoteContentRawText = (await page.locator(SELECTORS.quoteInfoboxBlockquote).textContent())

            if (quoteContentRawText) {

                const quoteContent = quoteContentRawText.split('\n').filter(t => t !== '')
                if (quoteContent && quoteContent.length == 2) {

                    return ok({

                        quoteHeader: null,
                        quoteContent: quoteContent[0] as string,
                        quoteReference: (quoteContent[1] as string).replaceAll("―", '')
                    })

                }
            }

        }


        const quoteHeader = (await page.locator(SELECTORS.irlQuoteHeader).textContent())!.replaceAll(REGEX.selectBracketsAndTextInside, "");
        const quoteContent = (await page.locator(SELECTORS.irlQuoteContent).textContent())!.replaceAll(REGEX.selectBracketsAndTextInside, "");
        const quoteReference = (await page.locator(SELECTORS.irlQuoteRef).textContent())!.replaceAll(REGEX.selectBracketsAndTextInside, "");


        const horseQuote: IrlHorseQuote = {
            quoteHeader,
            quoteContent,
            quoteReference
        }

        return ok(horseQuote)

    } catch (err) {

        if (err instanceof ReportError) {
            printReportError(err)
            addReportErrorToReport(err)
            return error(err)
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseQuote.ts", page.url(), err)
            return error(err)
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseQuote.ts", page.url(), Error(String(err)))
        return error(parseError(err))

    }

}
