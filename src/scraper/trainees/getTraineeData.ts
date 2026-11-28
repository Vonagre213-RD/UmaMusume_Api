import type { AptitudesTable, InitialStatsBoonsEntry, InitialStatsBoonsTable, Trainee } from "../../types/models/trainee/trainee.js";
import type { RawCharacterCard } from "../../types/tempData/rawCharacterCard.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { GAMETORA_TRAINEE_AVATAR_IMAGES_URL, GAMETORA_TRAINEE_CARD_IMAGES_URL, RESOURCESPATHS } from "../../variables/globals.js";
import getSupportEvents from "../supports/getSupportEvents.js";

export default function getTraineeData(): Trainee[] {
	if (!gameTemporalData.characterCards) {
		return [];
	}

	return gameTemporalData.characterCards.map((rawCard) => {
		const rawObjectives = gameTemporalData.uraObjectives.find((o) => o.char_id === rawCard.char_id);
		const rawEpithet = gameTemporalData.nicknames.find((n) => n.char === rawCard.char_id);

	
		const trainee: Trainee = {
			basicInfo: {
				event: rawCard.version ?? null,
				variantName: rawCard.title ?? "",
				trainee: rawCard.name_en ?? "",
				portrait: {
					name: rawCard.name_en ?? "",
					url: `${GAMETORA_TRAINEE_CARD_IMAGES_URL}${rawCard.char_id ?? 0}_${rawCard.card_id ?? 0}.png`,
					path: `${RESOURCESPATHS.game.characters}/${rawCard.url_name ?? ""}.png`
				},
				avatar: {
					name: rawCard.name_en ?? "",
					url: `${GAMETORA_TRAINEE_AVATAR_IMAGES_URL}${rawCard.card_id ?? 0}.png`,
					path: `${RESOURCESPATHS.game.characters}/${rawCard.url_name ?? ""}_avatar.png`
				},
				stars: rawCard.rarity ?? 0
			},
			charId: rawCard.char_id,
			cardId: rawCard.card_id,
			urlName: rawCard.url_name,
			tid: rawCard.tid,
			costume: rawCard.costume,
			premium: rawCard.premium,
			previewId: rawCard.preview_id,
			talentGroup: rawCard.talent_group,
			obtained: rawCard.obtained,
			eventStatuses: {
				jp: rawCard.event_statuses ?? [],
				en: rawCard.event_statuses_en ?? null,
				ko: rawCard.event_statuses_ko ?? null,
				tw: rawCard.event_statuses_zh_tw ?? null
			},
			release: {
				jp: rawCard.release ?? "",
				en: rawCard.release_en ?? null,
				ko: rawCard.release_ko ?? null,
				tw: rawCard.release_zh_tw ?? null
			},
			names: {
				enName: rawCard.name_en ?? "",
				jpName: rawCard.name_jp ?? "",
				koName: rawCard.name_ko ?? null,
				twName: rawCard.name_tw ?? null
			},
			titles: {
				enTitle: rawCard.title ?? "",
				enGlTitle: rawCard.title_en_gl ?? null,
				jpTitle: rawCard.title_jp ?? "",
				koTitle: rawCard.title_ko ?? null,
				twTitle: rawCard.title_tw ?? null
			},
			aptitudes: parseAptitudes(rawCard.aptitude),
			initialStats: parseInitialStats(rawCard),
			epithet: rawEpithet?.id ?? null,
			objId: rawObjectives?.obj_id,
			evolutions: gameTemporalData.evolutions.find((e) => e.card_id === rawCard.card_id),
			skills: {
				awakeningsSkills: rawCard.skills_awakening ?? [],
				awakeningsSkillsEn: rawCard.skills_awakening_en,
				awakeningsSkillsKo: rawCard.skills_awakening_ko,
				awakeningsSkillsTw: rawCard.skills_awakening_zh_tw,
				evolutionSkill: (rawCard.skills_evo ?? []).map((e) => e.new).filter((id) => id !== undefined),
				uniqueSkills: rawCard.skills_unique ?? [],
				innateSkills: rawCard.skills_innate ?? [],
				eventSkills: (rawCard.skills_event ?? []).map(Number)
			},
			objectives: (rawObjectives?.objectives ?? []).map((o) => ({
				goal: o.cond_id,
				type: o.cond_type,
				order: o.order,
				condValue: o.cond_value,
				condValue2: o.cond_value_2,
				raceChoice: o.race_choice,
				raceChoiceDetails: o.race_choice_details,
				raceType: o.race_type,
				targetType: o.target_type,
				turn: o.turn,
				raceIds: (o.races ?? []).map((r) => r.id),
				races: o.races
			})),
			trainingEvents: getSupportEvents(rawCard)
		};

		return trainee;
	});
}

function parseAptitudes(rawAptitude: string[] | undefined): AptitudesTable {
	const a = rawAptitude ?? [];

	return {
		surface: {
			turf: a[0] ?? "G",
			dirt: a[1] ?? "G"
		},
		distance: {
			sprint: a[2] ?? "G",
			mile: a[3] ?? "G",
			middle: a[4] ?? "G",
			long: a[5] ?? "G"
		},
		strategy: {
			front: a[6] ?? "G",
			pace: a[7] ?? "G",
			late: a[8] ?? "G",
			end: a[9] ?? "G"
		}
	};
}

function parseInitialStats(rawCard: RawCharacterCard): InitialStatsBoonsTable {
	const starStats: [number, number[] | undefined][] = [
		[rawCard.rarity ?? 1, rawCard.base_stats],
		[2, rawCard.two_star_stats],
		[3, rawCard.three_star_stats],
		[4, rawCard.four_star_stats],
		[5, rawCard.five_star_stats]
	];

	const stats: { starLevel: number; stats: InitialStatsBoonsEntry }[] = [];

	for (const [starLevel, values] of starStats) {
		if (!values) {
			continue;
		}

		stats.push({
			starLevel,
			stats: {
				speed: values[0] ?? 0,
				stamina: values[1] ?? 0,
				power: values[2] ?? 0,
				guts: values[3] ?? 0,
				wit: values[4] ?? 0
			}
		});
	}

	return {
		stats,
		bonuses: {
			speed: rawCard.stat_bonus?.[0] ?? 0,
			stamina: rawCard.stat_bonus?.[1] ?? 0,
			power: rawCard.stat_bonus?.[2] ?? 0,
			guts: rawCard.stat_bonus?.[3] ?? 0,
			wit: rawCard.stat_bonus?.[4] ?? 0
		}
	};
}
