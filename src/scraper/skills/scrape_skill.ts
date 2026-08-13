import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { Skill, SkillEffect, SkillInfo } from "../../types/models/skills/skill.js";
import { error, ok, parseError, type Result } from "../../types/result.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { BASE_URL } from "../../variables/globals.js";
import { addErrorToReport, addReportErrorToReport, ReportError } from "../../variables/report.js";
import { getImage } from "../helpers/get_image.js";
import printReportError from "../helpers/print_report_error.js";
import { urlTypeMap } from "../skill/scrape_skills_information.js";

export default async function scrapeSkill(page: Page, url: string, rarity: string): Promise<Result<Skill, Error>> {
	try {
		await page.goto(`${BASE_URL}${url}`);

		if (!(await page.locator(".skill-page-header").isVisible({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime }))) {
			throw new ReportError("Invalid Skill", "src/scraper/skill/scrape_skill.ts", "warning", url, "skill is invalid");
		}
		const skillIcon = await getImage(page, page.locator(".skill-page-header"));
		skillIcon!.url = `${BASE_URL}${skillIcon?.url.replaceAll(/width=.*/g, "width=255")}`;

		const innerTexts = await page.locator("//*[@class='skill-page-header']/div[position()=2]").innerText();

		const skillTexts = innerTexts.split("\n").filter((t) => t !== "");

		const skillInfoRows = await basicTableKeyValueScrapper(page.locator("//table[caption[text()='Skill Info']]"));

		const skillEffects = await getSkillEffects(page);

		const skillInfo = await updateSkillInfo(skillInfoRows);

		const type = urlTypeMap.get(skillIcon!.name) ?? "special skill";

		const fullSkill: Skill = {
			icon: skillIcon!,
			skillEffects: skillEffects,
			skillInfo: skillInfo,
			skillRarity: rarity,
			skillType: type
		};

		if (skillTexts.length === 3) {
			fullSkill.nameEN = skillTexts[0]!;
			fullSkill.nameJP = skillTexts[1]!;
			fullSkill.descriptionEN = skillTexts[2]!;
		}

		if (skillTexts.length === 2) {
			fullSkill.nameJP = skillTexts[0]!.replace("JP", "");

			if (/[a-zA-Z]/.test(skillTexts[1]!)) {
				fullSkill.descriptionEN = skillTexts[1]!;
			} else {
				fullSkill.descriptionEN = skillTexts[1]!;
			}
		}

		return ok(fullSkill);
	} catch (err) {
		if (err instanceof ReportError) {
			printReportError(err);
			addReportErrorToReport(err);
			return error(err);
		}
		if (err instanceof Error) {
			addErrorToReport(err.message, "warning", "src/scraper/skills/scrape_skill.ts", url, err);
			return error(err);
		}
		addErrorToReport(Error(String(err)).message, "warning", "src/scraper/skills/scrape_skill.ts", url, Error(String(err)));
		return error(parseError(err));
	}
}

//helpers

export type keyValueRow = {
	key: string;
	value: (BasicImageType & { text?: string }) | string;
};

async function updateSkillInfo(skillInfoRows: keyValueRow[]) {
	const skillInfo: SkillInfo = {
		skillPoints: 0,
		evaluationPoints: 0,
		pointRatio: 0
	};

	for (const row of skillInfoRows) {
		if (row.key === "Evaluation Points") {
			const splittedText = (row.value as string).split(" ");

			const points = Number(splittedText[0]!.trim());

			skillInfo.evaluationPoints = points;

			if (splittedText.length === 2) {
				const ratio = Number(splittedText[1]!.replaceAll(/[()]/g, "").trim());
				skillInfo.pointRatio = ratio;
			}
		}

		if (row.key === "Skill Points") {
			const splittedText = (row.value as string).split(" ");

			const points = Number(splittedText[0]!.trim());

			skillInfo.skillPoints = points;

			if (splittedText.length === 2) {
				const skillPointsFromPreviousUpgrades = Number(splittedText[1]!.trim());
				skillInfo.skillPointsFromPreviousUpgrades = skillPointsFromPreviousUpgrades;
			}
		}
		if (row.key === "Evolves From") {
			skillInfo.evolvesFrom = (row.value as BasicImageType & { text: string }).text;
		}
		if (row.key === "Evolution For") {
			skillInfo.evolutionFor = (row.value as BasicImageType & { text: string }).text;
		}
		if (row.key === "Unique Skill For") {
			skillInfo.uniqueSkillFor = (row.value as BasicImageType & { text: string }).text;
		}
	}

	return skillInfo;
}
export async function getSkillEffects(page: Page) {
	const blocks = await page.locator(".skill-effect-wrapper.fit-content").all();

	const skillEffects: SkillEffect[] = [];

	for (const block of blocks) {
		const tables = block.locator("table");

		const effects = (await basicTableKeyValueScrapper(tables.first()))
			.map((e) => ({ name: e.key, value: e.value }))
			.map((effect) => {
				return {
					...effect,
					value: Number((effect.value as string).replaceAll(/[a-zA-Z]/g, "").trim)
				};
			});

		let conditions: string[] = [];

		const trElements = tables.nth(1).locator("tr");

		if ((await trElements.count()) === 2) {
			conditions = (await trElements.nth(1).innerText()).split("AND").map((text) => text.trim());

			const preConditions = (await trElements.nth(0).innerText()).split("AND").map((text) => text.trim());

			skillEffects.push({
				effects: effects,
				conditions: conditions,
				preConditions: preConditions
			});
			continue;
		}

		conditions = (await trElements.nth(0).innerText()).split("AND").map((text) => text.trim());

		skillEffects.push({ effects: effects, conditions: conditions });
	}

	return skillEffects;
}

export async function basicTableKeyValueScrapper(tableElement: Locator) {
	const trElements = tableElement.locator("tr");

	const table = await trElements.evaluateAll((elements, baseUrl: string) => {
		function getImage(element: HTMLElement, name?: string): BasicImageType | null {
			const imageUrl = element.querySelector("img")!.getAttribute("src");

			if (!imageUrl) {
				return null;
			}

			if (!name) {
				const name = element.querySelector("a")!.getAttribute("href")!.replace("/File:", "");
				return {
					url: `${baseUrl}/${imageUrl}`,
					name: name.replace(".png", ""),
					path: `resources/party_dash/stories${imageUrl.replace("/File:", "")}`
				};
			}

			return {
				url: `${baseUrl}/${imageUrl}`,
				name: name,
				path: `resources/party_dash/stories/${imageUrl.replace("/File:", "")}`
			};
		}

		const data: keyValueRow[] = elements.map((element) => {
			const tdElement = element.querySelector("td");
			const thElement = element.querySelector("th");

			let tdImage: BasicImageType | string = "";

			const row: keyValueRow = {
				key: (thElement as HTMLElement).innerText,
				value: (tdElement as HTMLElement).innerText
			};

			const imgElement = tdElement!.querySelector("img");

			if (imgElement) {
				tdImage = getImage(tdElement as HTMLElement) ?? "";
				row.value = tdImage;
				const text = tdElement!.innerText.trim();

				if (text !== "") {
					(row.value as BasicImageType & { text?: string }).text = text;
				}
			}

			return row;
		});

		return data;
	}, BASE_URL);

	return table;
}
