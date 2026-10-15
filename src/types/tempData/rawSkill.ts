export interface RawSkillEffect {
    type: number;
    value: number;
    target?: number;
    target_details?: number;
    value_scale?: number;
    additional_activation?: number;
}

export interface RawSkillConditionGroup {
    base_time?: number;
    condition?: string;
    precondition?: string;
    effects?: RawSkillEffect[];
    [key: string]: any;
}

export interface RawSkillGeneVersion {
    activation?: number;
    condition_groups?: RawSkillConditionGroup[];
    cost?: number;
    id?: number;
    iconid?: number;
    rarity?: number;
    [key: string]: any;
}

export interface RawSkillPreEvo {
    card_id: number;
    old: number;
}

export interface RawSkill {
    id?: number;
    tid?: string;
    type?: number;
    activation?: number;
    rarity?: number;
    cost?: number;
    iconid?: number;
    enname?: string;
    jpname?: string;
    name_en?: string;
    name_ko?: string;
    name_tw?: string;
    endesc?: string;
    jpdesc?: string;
    desc_en?: string;
    desc_ko?: string;
    desc_tw?: string;
    char?: number[];
    char_e?: number[];
    sup_e?: number[][];
    sup_hint?: number[];
    sce_e?: number[];
    condition_groups?: RawSkillConditionGroup[];
    gene_version?: RawSkillGeneVersion;
    versions?: number[];
    evo?: number | boolean;
    evo_cond?: Array<Array<Array<Array<number | null | string> | number | string>>>;
    pre_evo?: RawSkillPreEvo;
    unreleased?: boolean;
    loc?: number;
    [key: string]: any;
}
