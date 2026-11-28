import type { Race } from "../types/races/race.js";

export const YEAR_LABELS: Record<number, string> = {
	1: "Junior C.",
	2: "Classic C.",
	3: "Senior C.",
	4: "Finals"
};

export const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const SURFACE_LABELS: Record<number, string> = {
	1: "Turf",
	2: "Dirt"
};

export const DIRECTION_LABELS: Record<number, Race["direction"]> = {
	1: "right",
	2: "left",
	4: "straight"
};
