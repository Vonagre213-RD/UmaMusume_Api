export interface RawKoSkill {
	id: number;
	iconid: number;
	name_ko: string;
	name_tw: string;
	enname: string;
	jpname: string;
	desc_ko: string;
	desc_tw: string;
	jpdesc: string;
	endesc: string;
	activation: number;
	cost: number;
	rarity: number;
	type: string[];
	versions: number[];
	condition_groups: unknown[];
	char: unknown;
	char_e: unknown;
	gene_version: unknown;
	sce_e: number[];
	sup_e: unknown[][];
	sup_hint: unknown[][];
}
