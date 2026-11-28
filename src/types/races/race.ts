import type { BasicImageType } from "../models/party_dash/shared_types.js";

export interface Race {
	icon: BasicImageType;
	names: {
		en: string;
		jp: string;
	};
	year: string;
	turn: string;
	surface: string | "varies";
	track: string;
	type: string | "varies";
	distance: number | "varies";
	gradeImage: BasicImageType;
	grade: string;
	direction: "left" | "right" | "straight" | "varies";
}
