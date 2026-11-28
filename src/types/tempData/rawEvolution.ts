export type RawCondition = string | number | string[] | number[];

export interface RawEvolutionHistory {
	data: {
		conditions: RawCondition[][][];
	};
	period: string;
}

export interface RawEvolution {
	conditions: RawCondition[][][];
	new: number;
	old: number;
	servers: string[];
	start: number;
	future?: Record<string, number> | undefined;
	history?: RawEvolutionHistory[] | undefined;
}

export interface RawEvolutionEntry {
	card_id?: number;
	evolutions: RawEvolution[];
	scenario_id?: number;
}
