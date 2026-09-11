import type {
	TSupport,
	TSupportChainEvent,
	TSupportChainEventLevel,
	TSupportEffect,
	TSupportEffectLevel,
	TSupportEventChoice,
	TSupportEventOutcome,
	TSupportEventOutcomeBonus,
	TSupportEventSection,
	TSupportEventSkill,
	TSupportHintSkill,
	TSupportName,
	TSupportReleaseDate,
	TSupportStatGain,
	TSupportStatGainBlock
} from "../../types/dataParser/supports/support.js";
import type { TTable, TTablesContainer } from "../character/mainPage/tables.js";

export type SupportTableType = TTablesContainer & {
	tables: {
		supports: TTable<TSupport>;
		supportNames: TTable<TSupportName>;
		supportReleaseDates: TTable<TSupportReleaseDate>;
		supportHintSkills: TTable<TSupportHintSkill>;
		supportEventSkills: TTable<TSupportEventSkill>;
		supportEffectLevels: TTable<TSupportEffectLevel>;
		supportEffects: TTable<TSupportEffect>;
		supportStatGainBlocks: TTable<TSupportStatGainBlock>;
		supportStatGains: TTable<TSupportStatGain>;
		supportEventSections: TTable<TSupportEventSection>;
		supportChainEventLevels: TTable<TSupportChainEventLevel>;
		supportChainEvents: TTable<TSupportChainEvent>;
		supportEventChoices: TTable<TSupportEventChoice>;
		supportEventOutcomes: TTable<TSupportEventOutcome>;
		supportEventOutcomeBonuses: TTable<TSupportEventOutcomeBonus>;
	};
};

export const supportTables: SupportTableType = {
	sectionName: "supports",
	tables: {
		supports: { rows: [], index: new Map(), sqlTableName: "supports", order: 0 },
		supportNames: { rows: [], index: new Map(), sqlTableName: "support_names", order: 1 },
		supportReleaseDates: { rows: [], index: new Map(), sqlTableName: "support_release_dates", order: 1 },
		supportHintSkills: { rows: [], index: new Map(), sqlTableName: "support_hint_skills", order: 2 },
		supportEventSkills: { rows: [], index: new Map(), sqlTableName: "support_event_skills", order: 2 },
		supportEffectLevels: { rows: [], index: new Map(), sqlTableName: "support_effect_levels", order: 1 },
		supportEffects: { rows: [], index: new Map(), sqlTableName: "support_effects", order: 2 },
		supportStatGainBlocks: { rows: [], index: new Map(), sqlTableName: "support_stat_gain_blocks", order: 1 },
		supportStatGains: { rows: [], index: new Map(), sqlTableName: "support_stat_gains", order: 2 },
		supportEventSections: { rows: [], index: new Map(), sqlTableName: "support_event_sections", order: 1 },
		supportChainEventLevels: { rows: [], index: new Map(), sqlTableName: "support_chain_event_levels", order: 2 },
		supportChainEvents: { rows: [], index: new Map(), sqlTableName: "support_chain_events", order: 3 },
		supportEventChoices: { rows: [], index: new Map(), sqlTableName: "support_event_choices", order: 4 },
		supportEventOutcomes: { rows: [], index: new Map(), sqlTableName: "support_event_outcomes", order: 5 },
		supportEventOutcomeBonuses: { rows: [], index: new Map(), sqlTableName: "support_event_outcome_bonuses", order: 6 }
	}
};
