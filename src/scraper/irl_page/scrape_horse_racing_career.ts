import type { Page } from "playwright";
import type { RacingCareer, RacingCareerMedia, RacingCareerParagraph, RacingCareerQuotes } from "../../types/models/irl_page/irl_page.js";
import { error, isOk, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { REGEX, RESOURCESPATHS, SELECTORS, } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapeHorseRacingCareer(page: Page): Promise<Result<RacingCareer, Error>> {
    try {
        const hasSection = await page.locator("div:has(h2#Racing_career)").locator(`//div[h2[@id='Racing_career']]/following-sibling::*[not(h2)][1]`).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasSection) {
            throw new ReportError("section not found", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", "warning", page.url(), "section not found", "section_not_found");
        }

        const racing_careerParagraphs = await scrapeRacingCareerParagraphs(page);
        const quotes = await scrapeRacingCareerQuotes(page);
        const media = await scrapeRacingCareerMedia(page);

        return ok({
            paragraphs: isOk(racing_careerParagraphs) ? racing_careerParagraphs.value : null,
            quotes: isOk(quotes) ? quotes.value : null,
            media: isOk(media) ? media.value : null
        });
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}

async function scrapeRacingCareerMedia(page: Page): Promise<Result<RacingCareerMedia[] | null, Error>> {
    try {
        const hasMedia = await page.locator(SELECTORS.racing_careerMedia).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasMedia) {
            return error(Error("has no media in racing career"));
        }

        const racing_careerQuoteElements = await page.locator(SELECTORS.racing_careerMediaFigures).all();

        const images = await Promise.all(
            racing_careerQuoteElements.map(async (figure) => {
                const imageCaption = await figure.locator("figcaption").textContent();
                const imagePath = `${RESOURCESPATHS.real_life.racingCareer}`;

                const imageData = await getImage(figure, imageCaption!.replaceAll("_", ""), imagePath);

                return {
                    name: imageData?.name ?? "",
                    caption: imageCaption as string,
                    url: imageData?.url ?? "",
                    path: imageData?.path ?? imagePath
                };
            })
        );

        return ok(images);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}
async function scrapeRacingCareerQuotes(page: Page): Promise<Result<RacingCareerQuotes[] | null, Error>> {
    try {
        const hasQuotes = await page.locator(SELECTORS.racing_careerQuotes_block).first().isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

        if (!hasQuotes) {
            return error(Error("doesn't has quotes"));
        }

        const racing_careerQuoteElements = await page.locator(SELECTORS.racing_careerQuotes).allTextContents();
        const quotes = racing_careerQuoteElements.map((element) => {
            const texts = element
                .split("\n")
                .filter((t) => t !== "")
                .map((t) => t.replaceAll("\n", "").replaceAll(REGEX.selectBracketsAndTextInsideGreedy, "").trim());

            if (texts.length === 2) {
                return {
                    content: texts[0] as string,
                    reference: (texts[1] as string).replaceAll("-", "").trim()
                };
            }

            return {
                content: texts[0] as string,
                reference: null
            };
        });

        return ok(quotes);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}
async function scrapeRacingCareerParagraphs(page: Page): Promise<Result<RacingCareerParagraph[] | null, Error>> {
    try {
        const racing_careerSection = await page.locator(SELECTORS.racing_careerSections).all();

        const sections = [];

        for (const section_header of racing_careerSection) {
            const data = await section_header.evaluate((element) => {
                let header: HTMLHeadingElement | null = element.querySelector("h3")!;

                if (!header) {
                    header = element.querySelector("h4");

                    if (!header) {
                        return;
                    }
                }

                const title = header!.textContent.replaceAll(/[\t\n]/g, "").trim();

                const section: {
                    title: string;
                    paragraphs: string[];
                } = {
                    title,
                    paragraphs: []
                };

                let currentSibling = element.nextElementSibling;

                while (currentSibling) {
                    if (currentSibling === null || currentSibling.tagName === "DIV") {
                        break;
                    }

                    const currentSiblingText = currentSibling.textContent.replaceAll(/\[.*\]/g, "").replaceAll("\n", "") as string;

                    section.paragraphs.push(currentSiblingText);
                    currentSibling = currentSibling.nextElementSibling;
                }

                return section;
            });

            if (!data) {
                continue;
            }
            sections.push(data);
        }

        return ok(sections);
    } catch (err) {
        if (err instanceof ReportError) {
            printReportError(err);
            addReportErrorToReport(err);
            return error(err);
        }
        if (err instanceof Error) {
            addErrorToReport(err.message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), err, "scrape_generic");
            return error(err);
        }
        addErrorToReport(Error(String(err)).message, "warning", "src/scraper/irl_page/scrapeHorseRacingCareer.ts", page.url(), Error(String(err)), "scrape_generic");
        return error(parseError(err));
    }
}
