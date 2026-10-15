export interface RawDbFilesCardTalentLevelUpgradeItem {
	id: number;
	item_category_1: number;
	item_category_2: number;
	item_category_3: number;
	item_category_4: number;
	item_category_5: number;
	item_category_6: number;
	item_category_7: number;
	item_category_8: number;
	item_category_9: number;
	item_category_10: number;
	item_category_11: number;
	item_category_12: number;
	item_category_13: number;
	item_id_1: number;
	item_id_2: number;
	item_id_3: number;
	item_id_4: number;
	item_id_5: number;
	item_id_6: number;
	item_id_7: number;
	item_id_8: number;
	item_id_9: number;
	item_id_10: number;
	item_id_11: number;
	item_id_12: number;
	item_id_13: number;
	item_num_1: number;
	item_num_2: number;
	item_num_3: number;
	item_num_4: number;
	item_num_5: number;
	item_num_6: number;
	item_num_7: number;
	item_num_8: number;
	item_num_9: number;
	item_num_10: number;
	item_num_11: number;
	item_num_12: number;
	item_num_13: number;
	start_date: number | string;
	talent_group_id: number;
	talent_level: number;
	upgrade_talent_level: number;
}

export interface RawDbFilesCardTalentUpgrade {
	id: number;
	item_category_1: number;
	item_category_2: number;
	item_category_3: number;
	item_category_4: number;
	item_category_5: number;
	item_category_6?: number;
	item_category_7?: number;
	item_category_8?: number;
	item_id_1: number;
	item_id_2: number;
	item_id_3: number;
	item_id_4: number;
	item_id_5: number;
	item_id_6?: number;
	item_id_7?: number;
	item_id_8?: number;
	item_num_1: number;
	item_num_2: number;
	item_num_3: number;
	item_num_4: number;
	item_num_5: number;
	item_num_6?: number;
	item_num_7?: number;
	item_num_8?: number;
	start_date?: string;
	talent_group_id: number;
	talent_level: number;
}

export interface RawDbFilesSingleModeRank {
	id: number;
	max_value: number;
	min_value: number;
}

export interface RawDbFilesSuccessionRelation {
	relation_point: number;
	relation_type: number;
}

export interface RawDbFilesSuccessionRelationMember {
	chara_id: number;
	id: number;
	relation_type: number;
}

export interface RawDbFilesSupportCardLevel {
	id: number;
	level: number;
	rarity: number;
	total_exp: number;
}

export interface RawDbFilesTrainingChallengeExam {
	id: number;
	score_group_id: number;
	feature_type: number;
	exellent_score: number;
	exellent_score_reward_coin: number;
	great_score: number;
	great_score_reward_coin: number;
	good_score: number;
	good_score_reward_coin: number;
	item_category_1: number;
	item_category_2: number;
	item_category_3: number;
	item_category_4: number;
	item_category_5: number;
	item_id_1: number;
	item_id_2: number;
	item_id_3: number;
	item_id_4: number;
	item_id_5: number;
	item_num_1: number;
	item_num_2: number;
	item_num_3: number;
	item_num_4: number;
	item_num_5: number;
}

export interface RawDbFilesTrainingChallengeScore {
	id: number;
	score_group_id: number;
	score_type: number;
	bonus_score: number;
	data: number;
	disp_order: number;
	reward_coin: number;
}
