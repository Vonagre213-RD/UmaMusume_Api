export const skillsQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS skills (
        id TEXT PRIMARY KEY,
        "skillId" REAL NOT NULL,
        "tid" TEXT,
        "iconImageId" TEXT,
        "baseCost" REAL NOT NULL,
        "activation" REAL NOT NULL,
        "rarity" REAL NOT NULL,
        FOREIGN KEY ("iconImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_names (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "jpName" TEXT,
        "enName" TEXT,
        "koName" TEXT,
        "twName" TEXT,
        "jpDescription" TEXT,
        "enDescription" TEXT,
        "koDescription" TEXT,
        "twDescription" TEXT,
        FOREIGN KEY ("skillId") REFERENCES skills(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_obtentions (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "characters" TEXT,
        "charactersEvent" TEXT,
        "supportHints" TEXT,
        "supportEvents" TEXT,
        "supportEventIds" TEXT,
        FOREIGN KEY ("skillId") REFERENCES skills(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_variants (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "evolvedFrom" TEXT,
        "otherVersions" TEXT,
        FOREIGN KEY ("skillId") REFERENCES skills(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_possible_evolutions (
        id TEXT PRIMARY KEY,
        "variantsId" TEXT NOT NULL,
        "source" TEXT NOT NULL,
        "evolutionName" TEXT NOT NULL,
        FOREIGN KEY ("variantsId") REFERENCES skill_variants(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_scenarios (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "scenarioName" TEXT NOT NULL,
        FOREIGN KEY ("skillId") REFERENCES skills(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_trigger_groups (
        id TEXT PRIMARY KEY,
        "skillId" TEXT NOT NULL,
        "baseDuration" TEXT NOT NULL,
        "baseCooldown" REAL,
        FOREIGN KEY ("skillId") REFERENCES skills(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_trigger_group_conditions (
        id TEXT PRIMARY KEY,
        "triggerGroupId" TEXT NOT NULL,
        "conditionGroup" REAL NOT NULL,
        "condition" TEXT NOT NULL,
        FOREIGN KEY ("triggerGroupId") REFERENCES skill_trigger_groups(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_trigger_group_preconditions (
        id TEXT PRIMARY KEY,
        "triggerGroupId" TEXT NOT NULL,
        "preconditionGroup" REAL NOT NULL,
        "precondition" TEXT NOT NULL,
        FOREIGN KEY ("triggerGroupId") REFERENCES skill_trigger_groups(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_trigger_group_effects (
        id TEXT PRIMARY KEY,
        "triggerGroupId" TEXT NOT NULL,
        "effectName" TEXT NOT NULL,
        "amount" REAL NOT NULL,
        "target" TEXT,
        "targetDetails" TEXT,
        "specialScalingId" TEXT,
        FOREIGN KEY ("triggerGroupId") REFERENCES skill_trigger_groups(id),
        FOREIGN KEY ("specialScalingId") REFERENCES skill_special_scalings(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_special_scalings (
        id TEXT PRIMARY KEY,
        "effectId" TEXT NOT NULL,
        "baseValue" REAL NOT NULL,
        "description" TEXT NOT NULL,
        FOREIGN KEY ("effectId") REFERENCES skill_trigger_group_effects(id)
    )`,
    `CREATE TABLE IF NOT EXISTS skill_special_scaling_table_rows (
        id TEXT PRIMARY KEY,
        "specialScalingId" TEXT NOT NULL,
        "multiplier" REAL NOT NULL,
        "stat" TEXT NOT NULL,
        "total" REAL NOT NULL,
        FOREIGN KEY ("specialScalingId") REFERENCES skill_special_scalings(id)
    )`
];

export const skillsQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_skills_iconImageId ON skills ("iconImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_names_skillId ON skill_names ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_obtentions_skillId ON skill_obtentions ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_variants_skillId ON skill_variants ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_possible_evolutions_variantsId ON skill_possible_evolutions ("variantsId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_scenarios_skillId ON skill_scenarios ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_trigger_groups_skillId ON skill_trigger_groups ("skillId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_trigger_group_conditions_triggerGroupId ON skill_trigger_group_conditions ("triggerGroupId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_trigger_group_preconditions_triggerGroupId ON skill_trigger_group_preconditions ("triggerGroupId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_trigger_group_effects_triggerGroupId ON skill_trigger_group_effects ("triggerGroupId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_trigger_group_effects_specialScalingId ON skill_trigger_group_effects ("specialScalingId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_special_scalings_effectId ON skill_special_scalings ("effectId")`,
    `CREATE INDEX IF NOT EXISTS idx_skill_special_scaling_table_rows_specialScalingId ON skill_special_scaling_table_rows ("specialScalingId")`
];
