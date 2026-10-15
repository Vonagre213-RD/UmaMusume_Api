export interface RawForesightModel {
	avg_gap_delta_seconds: number;
	avg_ja_gap_seconds: number;
	avg_server_gap_seconds: number;
	latest_delta_seconds: number;
	latest_shared_event: unknown;
	pace_ratio: number;
	server_seconds_per_ja_second: number;
	gap_pairs: unknown[];
	recent_shared_events: unknown[];
}

export interface RawForesightPredictedRelease {
	char_cards: unknown;
	scenarios: unknown;
	support_cards: unknown;
}

export interface RawForesightTimeline {
	future_char_banners: unknown[];
	future_cm: unknown[];
	future_legend_races: unknown[];
	future_scenarios: unknown[];
	future_story_events: unknown[];
	future_support_banners: unknown[];
}
