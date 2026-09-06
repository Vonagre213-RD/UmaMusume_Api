import type { TTable } from "../character/mainPage/tables.js";
import type {
    TSupport,
    TSupportName,
    TSupportReleaseDate,
    TSupportSkills,
    TSupportHintSkill,
    TSupportEventSkill,
    TSupportEffectLevel,
    TSupportEffect,
    TSupportStatGainBlock,
    TSupportStatGain,
    TSupportEventSection,
    TSupportChainEventLevel,
    TSupportChainEvent,
    TSupportEventChoice,
    TSupportEventOutcome,
    TSupportEventOutcomeBonus,
} from "../../types/dataParser/supports/support.js";

export type SupportTableType = {
    supports: TTable<TSupport>;
    supportNames: TTable<TSupportName>;
    supportReleaseDates: TTable<TSupportReleaseDate>;
    supportSkills: TTable<TSupportSkills>;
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

export const supportTables: SupportTableType = {
    supports: { rows: [], index: new Map(), sqlTableName: "supports" },
    supportNames: { rows: [], index: new Map(), sqlTableName: "support_names" },
    supportReleaseDates: { rows: [], index: new Map(), sqlTableName: "support_release_dates" },
    supportSkills: { rows: [], index: new Map(), sqlTableName: "support_skills" },
    supportHintSkills: { rows: [], index: new Map(), sqlTableName: "support_hint_skills" },
    supportEventSkills: { rows: [], index: new Map(), sqlTableName: "support_event_skills" },
    supportEffectLevels: { rows: [], index: new Map(), sqlTableName: "support_effect_levels" },
    supportEffects: { rows: [], index: new Map(), sqlTableName: "support_effects" },
    supportStatGainBlocks: { rows: [], index: new Map(), sqlTableName: "support_stat_gain_blocks" },
    supportStatGains: { rows: [], index: new Map(), sqlTableName: "support_stat_gains" },
    supportEventSections: { rows: [], index: new Map(), sqlTableName: "support_event_sections" },
    supportChainEventLevels: { rows: [], index: new Map(), sqlTableName: "support_chain_event_levels" },
    supportChainEvents: { rows: [], index: new Map(), sqlTableName: "support_chain_events" },
    supportEventChoices: { rows: [], index: new Map(), sqlTableName: "support_event_choices" },
    supportEventOutcomes: { rows: [], index: new Map(), sqlTableName: "support_event_outcomes" },
    supportEventOutcomeBonuses: { rows: [], index: new Map(), sqlTableName: "support_event_outcome_bonuses" },
};
