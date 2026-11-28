import { getDistanceCategory } from "./getDistanceCategory.js";

export function getRaceType(distances: number[]): string {
	const categories = new Set(distances.map(getDistanceCategory));

	if (categories.size !== 1) {
		return "Varies";
	}

	const [category] = categories;
	return category ?? "Varies";
}
