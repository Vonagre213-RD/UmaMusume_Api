const GRADE_LABELS: Record<number, string> = {
	100: "G1",
	200: "G2",
	300: "G3",
	400: "OP",
	700: "Pre-Op"
};

const GRADE_RIBBONS: Record<number, string> = {
	100: "05",
	200: "04",
	300: "03",
	400: "02",
	700: "06"
};

export function getGradeInfo(grade: number, special: boolean): { label: string; ribbon: string } {
	if (special) {
		if (grade === 900) {
			return { label: "make debut", ribbon: "00" };
		}
		if (grade === 800) {
			return { label: "maiden", ribbon: "01" };
		}
		return { label: "Pre-Op", ribbon: "07" };
	}

	return { label: GRADE_LABELS[grade] ?? String(grade), ribbon: GRADE_RIBBONS[grade] ?? "06" };
}
