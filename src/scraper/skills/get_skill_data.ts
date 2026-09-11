import type { Locator, Page } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import type { PossibleEvolution, RawSpecialScalingTableRow, Skill, SpecialScaling, SpecialScalingTableRow, TriggerGroup } from "../../types/models/skills/skill.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORIA_MEDIA_BASE_URL, REGEX, RESOURCESPATHS, SELECTORS } from "../../variables/globals.js";
import { basicTableScrapper } from "../helpers/basic_table_scrapper.js";
import { getImage } from "../helpers/get_image.js";

export default async function getSkillData(skillLocator: Locator, page: Page): Promise<Skill> {
	const moreButton = skillLocator.locator("div").last();

	await moreButton.click({ button: "left", timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	await page.locator(SELECTORS.skillTooltip).first().waitFor({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	const skillTooltip = page.locator(SELECTORS.skillTooltip).first();

	const [[icon, jpName, enName], [jpDescription, enDescription], rarity, otherVersions, baseCost, activation, evolvesFrom, characters, charactersEvents] = await Promise.all([
		getSkillNameAndIcon(page, skillTooltip),
		getSkillDescriptions(skillTooltip),
		getSkillRarity(skillTooltip),
		getOtherVersions(skillTooltip),
		getBaseCost(skillTooltip),
		getActivation(skillTooltip),
		getEvolvesFrom(skillTooltip),
		getCharactersObtentionData(page, skillTooltip, "Characters:"),
		getCharactersObtentionData(page, skillTooltip, "Characters (event):")
	]);

	const triggerGroups = await getTriggerGroups(page, skillTooltip);
	const supportHints = await getSupportInformation(page, skillTooltip, "Supports (hint):");
	const supportEvents = await getSupportInformation(page, skillTooltip, "Supports (event):");
	const possibleEvolutions = await getPossibleEvolutions(page, skillTooltip);
	const scenarios = await getScenariosIds(page, skillTooltip);

	const data: Skill = {
		icon: icon,
		basicNamingInfo: {
			enName: enName,
			jpName: jpName,
			jpDescription: jpDescription,
			enDescription: enDescription
		},
		obtentionData: {
			characters: characters,
			charactersEvent: charactersEvents,
			supportHints: supportHints,
			supportEvents: supportEvents
		},
		variants: {
			otherVersions: otherVersions,
			possibleEvolutions: possibleEvolutions,
			evolvedFrom: evolvesFrom
		},
		triggersGroup: triggerGroups,
		scenarios: scenarios,
		baseCost: baseCost,
		activation: activation,
		rarity: rarity
	};

	await skillTooltip.evaluate((element) => {
		element.remove();
	});

	return data;
}

async function getSkillNameAndIcon(page: Page, skillTooltip: Locator): Promise<[BasicImageType, string, string]> {
	const skillNamesAndIconElement = skillTooltip.locator(":scope > div").first();

	const icon = await getImage(page, skillNamesAndIconElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.skills);

	const namesTexts = await skillNamesAndIconElement.locator("span > div").allTextContents();

	const jpName = namesTexts[0]!;
	const enName = namesTexts[1]!;

	return [icon!, jpName, enName];
}

async function getEvolvesFrom(skillTooltip: Locator): Promise<string | null> {
	const hasEvolvesFrom = await skillTooltip.locator("div", { hasText: "Evolved from:" }).first().isVisible();
	let evolvesFrom: null | string = null;

	if (hasEvolvesFrom) {
		const evolvesFromElementText = await skillTooltip.locator("div", { hasText: "Evolved from:" }).textContent();

		evolvesFrom = evolvesFromElementText!.replaceAll("Evolved from:", "");
	}

	return evolvesFrom;
}

async function getPossibleEvolutions(page: Page, skillTooltip: Locator): Promise<PossibleEvolution[] | null> {
	const hasPossibleEvolutionsSection = await skillTooltip.locator("div", { hasText: "Show possible evolutions" }).first().isVisible();
	let possibleEvolutions: null | PossibleEvolution[] = null;

	if (hasPossibleEvolutionsSection) {
		const possibleEvolutionsButton = skillTooltip.locator("div", { hasText: "Show possible evolutions" }).first();

		await possibleEvolutionsButton.click();

		const evolutionsWindows = page.locator(SELECTORS.tooltipWindow).nth(1);

		const elements = await evolutionsWindows.locator(":scope > div").all();

		possibleEvolutions = [];

		const tasks = [];
		for (const element of elements) {
			tasks.push(
				(async () => {
					const textsElements = element.locator(SELECTORS.evolutionNameElement);

					const texts = await textsElements.allTextContents();

					possibleEvolutions!.push({
						source: texts[0]!,
						evolutionName: texts[1]!
					});
				})()
			);
		}

		await Promise.all(tasks);
	}

	return possibleEvolutions;
}

async function getScenariosIds(page: Page, skillTooltip: Locator): Promise<string[] | null> {
	const hasScenariosSection = await skillTooltip.locator("div", { hasText: "Scenarios:" }).first().isVisible();
	let scenarios: null | string[] = null;

	if (hasScenariosSection) {
		const scenariosSectionImgs = await skillTooltip.locator("div", { hasText: "Scenarios:" }).locator(SELECTORS.spanWithImage).all();

		scenarios = [];
		const tasks = [];
		for (const scenariosElement of scenariosSectionImgs) {
			tasks.push(
				(async () => {
					const scenariosImage = await getImage(page, scenariosElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.scenarios);

					scenarios!.push(scenariosImage!.name!);
				})()
			);
		}
		await Promise.all(tasks);

		scenarios = scenarios.filter((text) => text);
	}

	return scenarios;
}

async function getSupportInformation(page: Page, skillTooltip: Locator, name: string): Promise<string[] | null> {
	const hasSupportSection = await skillTooltip.locator("div", { hasText: name }).first().isVisible();
	let supports: null | string[] = null;

	if (hasSupportSection) {
		const supportSectionImgs = await skillTooltip.locator("div", { hasText: name }).locator(SELECTORS.spanWithImage).all();

		supports = [];
		for (const supportElement of supportSectionImgs) {
			await supportElement.click({ button: "left" });

			const supportWindow = page.locator(SELECTORS.tooltipWindow).nth(1);

			const url = await supportWindow.locator("a").getAttribute("href");

			const id = url!.match(REGEX.selectNameAfterLastSlash)!;

			supports.push(id[1]!);

			await supportElement.click({ button: "left" });
		}
		supports = supports.filter((text) => text);
	}

	return supports;
}

async function getCharactersObtentionData(page: Page, skillTooltip: Locator, name: string): Promise<string[] | null> {
	const hasCharactersSection = await skillTooltip.locator("div", { hasText: name }).first().isVisible();
	let characters: null | string[] = null;

	if (hasCharactersSection) {
		const charactersSectionImgs = await skillTooltip.locator("div", { hasText: name }).locator(SELECTORS.spanWithImage).all();
		characters = [];

		for (const imgElement of charactersSectionImgs) {
			const character = await getImage(page, imgElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.characters);

			if (character) {
				characters.push(character.name.replaceAll(" ", "_"));
			}
		}
	}

	return characters;
}

async function getSkillDescriptions(skillTooltip: Locator): Promise<[string, string]> {
	const descriptionsTexts = await skillTooltip.locator("div").filter({ hasText: "Description:" }).allTextContents();

	const jpDescription = descriptionsTexts[0]!.replaceAll("Description: ", "");
	const enDescription = descriptionsTexts[1]!.replaceAll("EN description:", "");

	return [jpDescription, enDescription];
}

async function getSkillRarity(skillTooltip: Locator): Promise<string> {
	const rarityText = await skillTooltip.locator("div").filter({ hasText: "Rarity:" }).textContent();
	return rarityText!.replaceAll("Rarity:", "").replaceAll("(⭐⭐⭐)", "(☆☆☆)");
}

async function getOtherVersions(skillTooltip: Locator): Promise<string[] | null> {
	const hasOtherVersions = await skillTooltip.locator("div", { hasText: "Other versions:" }).isVisible();
	if (!hasOtherVersions) {
		return null;
	}

	const otherVersionsText = await skillTooltip.locator("div", { hasText: "Other versions:" }).locator(":scope + div > div").allTextContents();

	return otherVersionsText;
}

async function getActivation(skillTooltip: Locator): Promise<string> {
	const activation = await skillTooltip.locator("div", { hasText: "Activation:" }).textContent();

	return activation!.replaceAll("Activation:", "").trim();
}

async function getTriggerGroups(page: Page, skillTooltip: Locator): Promise<TriggerGroup[]> {
	const hasTriggerGroups = await skillTooltip.locator("div", { hasText: "Trigger" }).first().isVisible();

	const triggerGroups: TriggerGroup[] = [];

	if (!hasTriggerGroups) {
		const singleTriggerGroup = skillTooltip.locator(":scope > div", { hasText: REGEX.selectConditionsLabel });

		const triggerData = await getTriggerGroupsData(page, singleTriggerGroup);

		triggerGroups.push(triggerData);

		return triggerGroups;
	}

	const triggerGroupsLocators = await skillTooltip.locator("div ", { hasText: REGEX.selectNumberedTriggerLabel }).all();
	for (const locator of triggerGroupsLocators) {
		const group = await getTriggerGroupsData(page, locator);

		triggerGroups.push(group);
	}

	return triggerGroups;
}

async function getBaseCost(skillTooltip: Locator): Promise<number> {
	const hasBaseCostElement = await skillTooltip.locator("div").filter({ hasText: "Base cost:" }).isVisible();

	let baseCost = 0;

	if (hasBaseCostElement) {
		const baseCostElementText = (await skillTooltip.locator("div").filter({ hasText: "Base cost:" }).textContent())!.replace("Base cost:", "").trim();

		baseCost = Number(baseCostElementText.replaceAll(REGEX.selectLettersSpacesAndColons, ""));
	}

	return baseCost;
}
async function getTriggerGroupsData(page: Page, triggerGroupLocator: Locator): Promise<TriggerGroup> {
	const [conditionsText, hasPreconditions, baseDurationText, hasBaseDuration, hasBaseCooldown] = await Promise.all([
		triggerGroupLocator.locator("div").filter({ hasText: REGEX.selectConditionsLabel }).textContent(),
		triggerGroupLocator.locator("div").filter({ hasText: "Preconditions:" }).isVisible(),
		triggerGroupLocator.locator("div").filter({ hasText: "Base duration:" }).textContent(),
		triggerGroupLocator.locator("div").filter({ hasText: "Base duration:" }).isVisible(),
		triggerGroupLocator.locator("div", { hasText: "Base cooldown:" }).isVisible()
	]);
	const conditions: string[][] | null = conditionsText!.split("@").map((row) => row.split("&").map((text) => text.replaceAll("\n", "")));

	let preconditions: string[][] | null = null;

	if (hasPreconditions) {
		const preconditionsText = (await triggerGroupLocator.locator("div").filter({ hasText: "Preconditions:" }).textContent())!.replace("Preconditions:", "").trim();
		preconditions = preconditionsText.split("@").map((row) => row.split("&").map((text) => text.replaceAll("\n", "")));
	}

	let baseDuration: "Infinite" | number = "Infinite";

	if (baseDuration && baseDurationText !== "Infinite" && hasBaseDuration) {
		const sanitizedText = baseDurationText!.replaceAll(REGEX.selectLettersSpacesAndPercents, "");
		baseDuration = Number(sanitizedText);
	}

	let baseCooldown: null | number = null;

	if (hasBaseCooldown) {
		const cooldownText = await triggerGroupLocator.locator("div", { hasText: "Base cooldown:" }).textContent();

		baseCooldown = Number(cooldownText!.replaceAll(REGEX.selectLettersSpacesAndColons, "").trim());
	}

	const effectsElements = await triggerGroupLocator.locator(":scope > div > div").filter({ hasText: REGEX.selectEffectLabel, hasNotText: "Target" }).all();

	const effects: {
		name: string;
		amount: number;
		target: string | null;
		specialScaling: SpecialScaling | null;
	}[] = [];

	for (const effectElement of effectsElements) {
		const text = await effectElement.textContent();

		const hasSibling = await effectElement.locator(":scope + div").isVisible();

		let target = null;

		if (hasSibling) {
			const siblingText = await effectElement.locator(":scope + div").textContent();

			if (siblingText!.includes("Target") || siblingText!.includes("target")) {
				target = siblingText!.match(REGEX.selectTargetAfterColon)![1];
			}
		}

		if (!text) {
			continue;
		}
		let effectTexts: RegExpMatchArray | null = null;

		if (!text.includes("target")) {
			effectTexts = text!.match(REGEX.selectEffectNameAndAmount)!;

			if (!effectTexts) {
				continue;
			}
		}
		if (effectTexts === null) {
			continue;
		}

		let amount: number = Number(effectTexts[2]!.replaceAll(REGEX.removeAllText, ""));

		if (!amount || Number.isNaN(amount)) {
			amount = 0;
		}

		let specialScaling: SpecialScaling | null = null;
		if (text.includes("Special scaling")) {
			const specialScalingElement = effectElement.locator("span", { hasText: "Special scaling" });
			await specialScalingElement.click({ button: "left" });

			const tableContainer = page.locator(SELECTORS.tooltipWindow).last();

			const tableElement = tableContainer.locator("table");

			const tableRawData = await basicTableScrapper<RawSpecialScalingTableRow>(tableElement, "empty", ["stat", "multiplier", "total"]);

			const tableData: SpecialScalingTableRow[] = tableRawData.map((row) => {
				return {
					stat: row.stat,
					multiplier: Number(row.multiplier.replaceAll(/[a-zA-Z]/g, "")),
					total: Number(row.total)
				};
			});

			const allDivs = tableElement.locator("..").locator("div");

			const baseValue = Number((await allDivs.first().textContent())!.replaceAll(/[a-zA-Z ]/g, "").replace(/\.$/, ""));

			const description = await allDivs.last().textContent();

			const specialScalingData: SpecialScaling = {
				baseValue: baseValue,
				descripttion: description!,
				scalingValues: tableData
			};

			specialScaling = specialScalingData;
			await specialScalingElement.evaluate((el) => el.remove());
		}

		effects.push({
			name: effectTexts[1]!.replaceAll(REGEX.selectEffectNumberedPrefix, "").trim()!,
			amount: amount,
			target: target ?? null,
			specialScaling: specialScaling
		});
	}

	return {
		conditions: conditions,
		preconditions: preconditions,
		effects: effects,
		baseDuration: baseDuration,
		baseCooldown: baseCooldown
	};
}
