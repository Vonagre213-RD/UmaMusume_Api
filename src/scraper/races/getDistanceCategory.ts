export function getDistanceCategory(distance: number): "Short" | "Mile" | "Medium" | "Long" | null {
	if (distance === 99999) {
		return null;
	}
	if (distance <= 1400) {
		return "Short";
	}
	if (distance <= 1800) {
		return "Mile";
	}
	if (distance <= 2400) {
		return "Medium";
	}
	return "Long";
}
