import type { Race } from "../../types/races/race.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { GAMETORA_RACE_BANNER_IMAGES_URL, GAMETORA_RACE_GRADE_RIBBONS_URL, RESOURCESPATHS } from "../../variables/globals.js";
import { DIRECTION_LABELS, MONTH_LABELS, SURFACE_LABELS, YEAR_LABELS } from "../../variables/raceConstants.js";
import { getGradeInfo } from "./getGradeInfo.js";
import { getRaceType } from "./getRaceType.js";

export default function getRaceData(): Race[] {
	if (!gameTemporalData.raceInstances) {
		return [];
	}

	const racetracks = gameTemporalData.racetracksExtended;
	const orderedInstances = [...gameTemporalData.raceInstances].reverse().sort((a, b) => b.year - a.year || b.month - a.month || b.half - a.half);

	return orderedInstances.map((instance) => {
		const details = instance.details;
		const alts = details.alts ?? [];
		const special = instance.special_race === true;

		const altDistances = alts.map((alt) => alt.distance).filter((distance): distance is number => distance !== undefined);
		const gradeInfo = getGradeInfo(details.grade, special);

		let distance: number;
		if (details.distance === 99999 || altDistances.some((altDistance) => altDistance !== details.distance)) {
			distance = 0;
		} else {
			distance = details.distance;
		}

		let direction: Race["direction"];
		if (details.direction === 99999 || alts.some((alt) => alt.direction !== details.direction)) {
			direction = "varies";
		} else {
			direction = DIRECTION_LABELS[details.direction] ?? "varies";
		}

		let track: string;
		if (details.track === 99999 || alts.some((alt) => alt.track !== details.track)) {
			track = "Varies";
		} else {
			track = racetracks.find((racetrack) => racetrack.id === details.track)?.name_en ?? "";
		}

		const turn = instance.month === 99999 ? "???" : instance.half === 1 ? `Early ${MONTH_LABELS[instance.month - 1] ?? ""}` : `Late ${MONTH_LABELS[instance.month - 1] ?? ""}`;
		const ribbonName = `utx_txt_grade_ribbon_${gradeInfo.ribbon}`;
		const bannerId = String(details.banner_id);

		const race: Race = {
			icon: {
				name: bannerId,
				url: `${GAMETORA_RACE_BANNER_IMAGES_URL}${bannerId}.png`,
				path: `${RESOURCESPATHS.game.races}/${bannerId}.png`
			},
			names: {
				en: details.name_ja,
				jp: details.name_en
			},
			year: YEAR_LABELS[instance.year] ?? String(instance.year),
			turn,
			surface: details.terrain === 99999 ? "Varies" : (SURFACE_LABELS[details.terrain] ?? "Varies"),
			track,
			type: getRaceType([details.distance, ...altDistances]),
			distance,
			gradeImage: {
				name: ribbonName,
				url: `${GAMETORA_RACE_GRADE_RIBBONS_URL}${ribbonName}.png`,
				path: `${RESOURCESPATHS.game.races}/${ribbonName}.png`
			},
			grade: gradeInfo.label,
			direction
		};

		return race;
	});
}
