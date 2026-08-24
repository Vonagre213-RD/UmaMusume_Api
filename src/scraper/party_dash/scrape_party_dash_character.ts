import type { Locator, Page } from "playwright";
import type {
       BasicImageType,
       PartyDashCharacter,
       PartyDashSkill,
       PartyDashStat,
       StatRanks,
} from "../../types/models/party_dash/party_dash.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import {
       REGEX,
       SELECTORS,
       UMAMUSUME_WIKI_BASE_URL,
} from "../../variables/globals.js";
import {
       addErrorToReport,
       addReportErrorToReport,
       ReportError,
} from "../../variables/report.js";
import printReportError from "../helpers/print_report_error.js";

export default async function scrapePartyDashCharacter(
       page: Page,
       url: string,
): Promise<Result<PartyDashCharacter>> {
       try {
              await page.goto(`${UMAMUSUME_WIKI_BASE_URL}${url}`);

              const biography = await getBiography(page);
              const statsTable = await getStatsTable(page);
              const skills = await getCharacterSkills(page);
              const characterImage = await getCharacterImage(page);

              return ok({
                     characterSprite: characterImage,
                     skills: skills!,
                     biography: biography!,
                     stats: statsTable!,
              });
       } catch (err) {
              if (err instanceof ReportError) {
                     printReportError(err);
                     addReportErrorToReport(err);
                     return error(err);
              }
              if (err instanceof Error) {
                     addErrorToReport(
                            err.message,
                            "warning",
                            "src/scraper/party_dash/scrape_party_dash_character.ts",
                            page.url(),
                            err,
                     );
                     return error(err);
              }
              addErrorToReport(
                     Error(String(err)).message,
                     "warning",
                     "src/scraper/party_dash/scrape_party_dash_character.ts",
                     page.url(),
                     Error(String(err)),
              );
              return error(parseError(err));
       }
}

async function getCharacterImage(page: Page): Promise<BasicImageType> {
       const imageDescription = await page
              .locator("figure > figcaption")
              .innerText();
       const imageUrl = await page
              .locator("figure")
              .locator("img")
              .getAttribute("src");

       const characterImage: BasicImageType = {
              name: imageDescription,
              url: `${UMAMUSUME_WIKI_BASE_URL}${imageUrl}`,
              path: `resources/party_dash/character/${imageDescription.replaceAll(" ", "_")}.png`,
       };

       return characterImage;
}

async function getBiography(page: Page): Promise<string> {
       return await page.locator(SELECTORS.partyDashBiographyParagraphs).innerText();
}

async function getStatsTable(page: Page): Promise<PartyDashStat[] | undefined> {
       const hasStatsSection = await page
              .locator(`//div[h2[@id='Stats']]/following-sibling::*[not(h2)][1]`)
              .isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

       if (!hasStatsSection) {
              return;
       }

       const statsTable = page.locator(".wikitable.uma-theme").first();

       const tableHeaders = await statsTable.locator("th").allTextContents();

       const statsData = await statsTable.locator("td").all();

       const characterStats: PartyDashStat[] = await Promise.all(
              statsData.map(async (element, index) => {
                     const imageUrl = await element.locator("img").getAttribute("src");
                     const rank = imageUrl!.match(REGEX.selectRankImageName);
                     const statName = tableHeaders[index];

                     const statImage = {
                            name: rank![0].replaceAll(".", ""),
                            url: `${UMAMUSUME_WIKI_BASE_URL}${imageUrl!}`,
                            path: `resources/game/stats/${rank![0]!}png`,
                     };
                     return {
                            name: statName!.replaceAll("\n", "")!,
                            rank: rank![2]!.replaceAll(".", "") as StatRanks,
                            statImage: statImage!,
                     };
              }),
       );

       return characterStats;
}

async function getCharacterSkills(
       page: Page,
): Promise<PartyDashSkill[] | null> {
       const hasSkillsSections = await page
              .locator(`//div[h2[@id='Skills']]/following-sibling::*[not(h2)][1]`)
              .isVisible();

       if (!hasSkillsSections) {
              return null;
       }

       const gamemodes = await page.locator(SELECTORS.skillsGamemodesDivs).all();

       const skills: PartyDashSkill[] = [];

       for (const gamemode of gamemodes) {
              const gamemodeName = await gamemode.innerText();
              const gamemodeId = await gamemode.locator("h3").getAttribute("id");

              const skillTypesElements = await gamemode
                     .locator(
                            `xpath=.//following-sibling::div[h4][preceding::h3[1][@id='${gamemodeId}']]`,
                     )
                     .all();

              for (const skillTypeElement of skillTypesElements) {
                     const skillElement = skillTypeElement.locator(
                            "xpath=.//following-sibling::div[1]",
                     );
                     const skillType = await skillTypeElement.innerText();

                     const skill = await scrapeSkillDataFromElement(
                            skillElement,
                            gamemodeName,
                            skillType,
                     );
                     skills.push(skill);
              }
              if (skillTypesElements.length > 0) {
                     continue;
              }

              const skillElement = gamemode.locator("xpath=.//following-sibling::div[1]");
              const skill = await scrapeSkillDataFromElement(skillElement, gamemodeName);
              skills.push(skill);
       }
       return skills;

       async function scrapeSkillDataFromElement(
              element: Locator,
              gamemode: string,
              type?: string,
       ): Promise<PartyDashSkill> {
              const name = await element.locator(".pds-background").innerText();

              const skillIconUrl = await element.locator("img").getAttribute("src");

              const skillIcon = {
                     name,
                     url: `${UMAMUSUME_WIKI_BASE_URL}${skillIconUrl!}`,
                     path: `resources/party_dash/skills/${name.replaceAll(" ", "_")}.png`,
              };

              const description = await element.locator(".pds-lower").innerText();

              if (type) {
                     return {
                            mainEvent: gamemode,
                            type,
                            name,
                            skillIcon,
                            description,
                     };
              }

              return {
                     mainEvent: gamemode,
                     name,
                     skillIcon,
                     description,
              };
       }

       return skills;
}
