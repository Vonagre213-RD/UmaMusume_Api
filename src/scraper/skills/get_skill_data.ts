import type { Locator, Page } from "playwright";
import type { PossibleEvolution, Skill, TriggerGroup } from "../../types/models/skills/skill.js";
import { CONFIGURATION_DATA } from "../../variables/configuration_data.js";
import { GAMETORIA_MEDIA_BASE_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { getImage } from "../helpers/get_image.js";

export default async function getSkillData(skillLocator: Locator, page: Page): Promise<Skill> {
	const moreButton = skillLocator.locator("div").last();

	await moreButton.click({ button: "left" });

	await page.locator(".skills_skill_tooltip__JIWMZ").first().waitFor({ timeout: CONFIGURATION_DATA.config.defaultTimeoutTime });

	const skillTooltip = page.locator(".skills_skill_tooltip__JIWMZ").first();

	const { icon, jpName, enName } = await getSkillNameAndIcon(page, skillTooltip);

	const { jpDescription, enDescription } = await getSkillDescriptions(skillTooltip);

	const rarity = await getSkillRarity(skillTooltip);

	const otherVersions = await getOtherVersions(skillTooltip);

	const triggerGroups = await getTriggerGroups(skillTooltip);

	const baseCost = await getBaseCost(skillTooltip);

	const characters = await getCharactersObtentionData(page, skillTooltip, "Characters:");
	const charactersEvents = await getCharactersObtentionData(page, skillTooltip, "Characters (event):");

	const supportHints = await getSupportInformation(page, skillTooltip, "Supports (hint):");
	const supportEvents = await getSupportInformation(page, skillTooltip, "Supports (event):");

	const activation = await getActivation(skillTooltip);

	const possibleEvolutions = await getPossibleEvolutions(page, skillTooltip);

	const evolvesFrom = await getEvolvesFrom(skillTooltip);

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

async function getSkillNameAndIcon(page: Page, skillTooltip: Locator) {
	const skillNamesAndIconElement = skillTooltip.locator(":scope > div").first();

	const icon = await getImage(page, skillNamesAndIconElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.skills);

	const namesTexts = await skillNamesAndIconElement.locator("span > div").allTextContents();

	const jpName = namesTexts[0]!;
	const enName = namesTexts[1]!;

	return { icon, jpName, enName };
}

async function getEvolvesFrom(skillTooltip: Locator) {
	const hasEvolvesFrom = await skillTooltip.locator("div", { hasText: "Evolved from:" }).first().isVisible();
	let evolvesFrom: null | string = null;

	if (hasEvolvesFrom) {
		const evolvesFromElementText = await skillTooltip.locator("div", { hasText: "Evolved from:" }).textContent();

		evolvesFrom = evolvesFromElementText!.replaceAll("Evolved from:", "");
	}

	return evolvesFrom;
}

async function getPossibleEvolutions(page: Page, skillTooltip: Locator) {
	const hasPossibleEvolutionsSection = await skillTooltip.locator("div", { hasText: "Show possible evolutions" }).first().isVisible();
	let possibleEvolutions: null | PossibleEvolution[] = null;

	if (hasPossibleEvolutionsSection) {
		const possibleEvolutionsButton = skillTooltip.locator("div", { hasText: "Show possible evolutions" }).first();

		await possibleEvolutionsButton.click();

		const evolutionsWindows = page.locator(".tooltips_tooltip__NxFYo").nth(1);

		const elements = await evolutionsWindows.locator(":scope > div").all();

		possibleEvolutions = [];

		for (const element of elements) {
			const textsElements = element.locator("span:has(div) > div");

			const texts = await textsElements.allTextContents();

			possibleEvolutions.push({
				source: texts[0]!,
				evolutionName: texts[1]!
			});
		}
	}

	return possibleEvolutions;
}

async function getScenariosIds(page: Page, skillTooltip: Locator) {
	const hasScenariosSection = await skillTooltip.locator("div", { hasText: "Scenarios:" }).first().isVisible();
	let scenarios: null | string[] = null;

	if (hasScenariosSection) {
		const scenariosSectionImgs = await skillTooltip.locator("div", { hasText: "Scenarios:" }).locator("span:has(> img)").all();

		scenarios = [];
		for (const scenariosElement of scenariosSectionImgs) {
			const scenariosImage = await getImage(page, scenariosElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.scenarios);

			scenarios.push(scenariosImage!.name!);

			await scenariosElement.click({ button: "left" });
		}
		scenarios = scenarios.filter((text) => text);
	}

	return scenarios;
}

async function getSupportInformation(page: Page, skillTooltip: Locator, name: string) {
	const hasSupportSection = await skillTooltip.locator("div", { hasText: name }).first().isVisible();
	let supports: null | string[] = null;

	if (hasSupportSection) {
		const supportSectionImgs = await skillTooltip.locator("div", { hasText: name }).locator("span:has(> img)").all();

		supports = [];
		for (const supportElement of supportSectionImgs) {
			await supportElement.click({ button: "left" });

			const supportWindow = page.locator(".tooltips_tooltip__NxFYo").nth(1);

			const url = await supportWindow.locator("a").getAttribute("href");

			const id = url!.match(/.*\/(.*)/)!;

			supports.push(id[1]!);

			await supportElement.click({ button: "left" });
		}
		supports = supports.filter((text) => text);
	}

	return supports;
}

async function getCharactersObtentionData(page: Page, skillTooltip: Locator, name: string) {
	const hasCharactersSection = await skillTooltip.locator("div", { hasText: name }).first().isVisible();
	let characters: null | string[] = null;

	if (hasCharactersSection) {
		const charactersSectionImgs = await skillTooltip.locator("div", { hasText: name }).locator("span:has(> img)").all();

		for (const imgElement of charactersSectionImgs) {
			const character = await getImage(page, imgElement, GAMETORIA_MEDIA_BASE_URL, undefined, RESOURCESPATHS.game.characters);
			characters = [];

			if (character) {
				characters.push(character.name.replaceAll(" ", "_"));
			}
		}
	}

	return characters;
}

async function getSkillDescriptions(skillTooltip: Locator) {
	const descriptionsTexts = await skillTooltip.locator("div").filter({ hasText: "Description:" }).allTextContents();

	const jpDescription = descriptionsTexts[0]!.replaceAll("Description: ", "");
	const enDescription = descriptionsTexts[1]!.replaceAll("EN description:", "");

	return { jpDescription, enDescription };
}

async function getSkillRarity(skillTooltip: Locator) {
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

async function getActivation(skillTooltip: Locator) {
	const activation = await skillTooltip.locator("div", { hasText: "Activation:" }).textContent();

	return activation!.replaceAll("Activation:", "").trim();
}

async function getTriggerGroups(skillTooltip: Locator): Promise<TriggerGroup[]> {
	const hasTriggerGroups = await skillTooltip.locator("div", { hasText: "Trigger" }).first().isVisible();

	const triggerGroups: TriggerGroup[] = [];

	if (!hasTriggerGroups) {
		const singleTriggerGroup = skillTooltip.locator(":scope > div", { hasText: /Conditions:/ });

		const triggerData = await getTriggerGroupsData(singleTriggerGroup);

		triggerGroups.push(triggerData);

		return triggerGroups;
	}

	const triggerGroupsLocators = await skillTooltip.locator("div ", { hasText: /Trigger [0-9].+/ }).all();
	for (const locator of triggerGroupsLocators) {
		const group = await getTriggerGroupsData(locator);

		triggerGroups.push(group);
	}

	return triggerGroups;
}

async function getBaseCost(skillTooltip: Locator) {
	const hasBaseCostElement = await skillTooltip.locator("div").filter({ hasText: "Base cost:" }).isVisible();

	let baseCost = 0;

	if (hasBaseCostElement) {
		const baseCostElementText = (await skillTooltip.locator("div").filter({ hasText: "Base cost:" }).textContent())!.replace("Base cost:", "").trim();

		baseCost = Number(baseCostElementText.replaceAll(/[a-zA-Z :]/g, ""));
	}

	return baseCost;
}
async function getTriggerGroupsData(triggerGroupLocator: Locator): Promise<TriggerGroup> {
	const conditionsText = (await triggerGroupLocator
		.locator("div")
		.filter({ hasText: /Conditions:/ })
		.textContent())!
		.replace("Conditions:", "")
		.trim();

	const conditions: string[][] | null = conditionsText.split("@").map((row) => row.split("&").map((text) => text.replaceAll("\n", "")));

	let preconditions: string[][] | null = null;

	const hasPreconditions = await triggerGroupLocator.locator("div").filter({ hasText: "Preconditions:" }).isVisible();

	if (hasPreconditions) {
		const preconditionsText = (await triggerGroupLocator.locator("div").filter({ hasText: "Preconditions:" }).textContent())!.replace("Preconditions:", "").trim();
		preconditions = preconditionsText.split("@").map((row) => row.split("&").map((text) => text.replaceAll("\n", "")));
	}

	const baseDurationText = (await triggerGroupLocator.locator("div").filter({ hasText: "Base duration:" }).textContent())!.replace("Base duration:", "").trim();

	let baseDuration: "Infinite" | number = "Infinite";

	if (baseDuration && baseDurationText !== "Infinite") {
		const sanitizedText = baseDurationText.replaceAll(/[a-zA-Z %]/g, "");

		baseDuration = Number(sanitizedText);
	}

	const hasBaseCooldown = await triggerGroupLocator.locator("div", { hasText: "Base cooldown:" }).isVisible();
	let baseCooldown: null | number = null;

	if (hasBaseCooldown) {
		const cooldownText = await triggerGroupLocator.locator("div", { hasText: "Base cooldown:" }).textContent();

		baseCooldown = Number(cooldownText!.replaceAll(/[a-zA-Z :]/g, "").trim());
	}

	const effectsElements = await triggerGroupLocator
		.locator(":scope > div > div")
		.filter({ hasText: /Effect [0-9]|Effect:/, hasNotText: "Target" })
		.all();

	const effects: {
		name: string;
		amount: number;
		target: string | null;
	}[] = [];

	for (const effectElement of effectsElements) {
		const text = await effectElement.textContent();

		const hasSibling = await effectElement.locator(":scope + div").isVisible();

		let target = null;

		if (hasSibling) {
			const siblingText = await effectElement.locator(":scope + div").textContent();

			if (siblingText!.includes("Target") || siblingText!.includes("target")) {
				target = siblingText!.match(/.*: (.*)/)![1];
			}
		}

		if (!text) {
			continue;
		}
		let effectTexts: RegExpMatchArray | "" = "";

		if (!text.includes("target")) {
			effectTexts = text!.match(/(.*)(\(.*\))/)!;

			if (!effectTexts) {
				continue;
			}
		}

		effects.push({
			name: effectTexts[1]!.replaceAll(/Effect [0-9]:|Effect:/g, "").trim()!,
			amount: Number(effectTexts[2]!.replaceAll(/[()]/g, "")),
			target: target ?? null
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
