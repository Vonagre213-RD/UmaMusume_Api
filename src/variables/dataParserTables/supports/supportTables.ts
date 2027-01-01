import type {
	TSupport,
	TSupportEffect,
	TSupportEffectLevel,
	TSupportEvent,
	TSupportEventChoice,
	TSupportEventReward,
	TSupportEventSection,
	TSupportEventSkill,
	TSupportHintSkill,
	TSupportName,
	TSupportReleaseDate,
	TSupportStatGain,
	TSupportStatGainBlock,
	TSupportTitle
} from "../../../types/dataParser/supports/support.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type SupportTableType = TTablesContainer & {
	tables: {
		supports: TTable<TSupport>;
		supportNames: TTable<TSupportName>;
		supportTitles: TTable<TSupportTitle>;
		supportReleaseDates: TTable<TSupportReleaseDate>;
		supportHintSkills: TTable<TSupportHintSkill>;
		supportEventSkills: TTable<TSupportEventSkill>;
		supportEffectLevels: TTable<TSupportEffectLevel>;
		supportEffects: TTable<TSupportEffect>;
		supportStatGainBlocks: TTable<TSupportStatGainBlock>;
		supportStatGains: TTable<TSupportStatGain>;
		supportEventSections: TTable<TSupportEventSection>;
		supportEvents: TTable<TSupportEvent>;
		supportEventChoices: TTable<TSupportEventChoice>;
		supportEventRewards: TTable<TSupportEventReward>;
	};
};

export const supportTables: SupportTableType = {
	sectionName: "supports",
	tables: {
		supports: { rows: [], index: new Map(), sqlTableName: "supports", order: 0 },
		supportNames: { rows: [], index: new Map(), sqlTableName: "support_names", order: 1 },
		supportTitles: { rows: [], index: new Map(), sqlTableName: "support_titles", order: 1 },
		supportReleaseDates: { rows: [], index: new Map(), sqlTableName: "support_release_dates", order: 1 },
		supportHintSkills: { rows: [], index: new Map(), sqlTableName: "support_hint_skills", order: 2 },
		supportEventSkills: { rows: [], index: new Map(), sqlTableName: "support_event_skills", order: 2 },
		supportEffectLevels: { rows: [], index: new Map(), sqlTableName: "support_effect_levels", order: 1 },
		supportEffects: { rows: [], index: new Map(), sqlTableName: "support_effects", order: 2 },
		supportStatGainBlocks: { rows: [], index: new Map(), sqlTableName: "support_stat_gain_blocks", order: 1 },
		supportStatGains: { rows: [], index: new Map(), sqlTableName: "support_stat_gains", order: 2 },
		supportEventSections: { rows: [], index: new Map(), sqlTableName: "support_event_sections", order: 1 },
		supportEvents: { rows: [], index: new Map(), sqlTableName: "support_events", order: 2 },
		supportEventChoices: { rows: [], index: new Map(), sqlTableName: "support_event_choices", order: 3 },
		supportEventRewards: { rows: [], index: new Map(), sqlTableName: "support_event_rewards", order: 4 }
	}
};

