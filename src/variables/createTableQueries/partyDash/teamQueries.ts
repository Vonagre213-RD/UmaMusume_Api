export const teamQueries: string[] = [
    `CREATE TABLE IF NOT EXISTS teams (
        id TEXT PRIMARY KEY,
        "partyDashId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "teamStory" TEXT,
        "description" TEXT NOT NULL,
        FOREIGN KEY ("partyDashId") REFERENCES party_dashes(id)
    )`,
    `CREATE TABLE IF NOT EXISTS team_members (
        id TEXT PRIMARY KEY,
        "teamId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "biography" TEXT NOT NULL,
        "characterSpriteImageId" TEXT NOT NULL,
        FOREIGN KEY ("teamId") REFERENCES teams(id),
        FOREIGN KEY ("characterSpriteImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS team_member_stats (
        id TEXT PRIMARY KEY,
        "teamMemberId" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "rank" TEXT NOT NULL,
        "statImageId" TEXT NOT NULL,
        FOREIGN KEY ("teamMemberId") REFERENCES team_members(id),
        FOREIGN KEY ("statImageId") REFERENCES basic_images(id)
    )`,
    `CREATE TABLE IF NOT EXISTS team_member_skills (
        id TEXT PRIMARY KEY,
        "teamMemberId" TEXT NOT NULL,
        "mainEvent" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "type" TEXT,
        "description" TEXT NOT NULL,
        "skillIconId" TEXT NOT NULL,
        FOREIGN KEY ("teamMemberId") REFERENCES team_members(id),
        FOREIGN KEY ("skillIconId") REFERENCES basic_images(id)
    )`
];

export const teamQueriesIndexes: string[] = [
    `CREATE INDEX IF NOT EXISTS idx_teams_partyDashId ON teams ("partyDashId")`,
    `CREATE INDEX IF NOT EXISTS idx_team_members_teamId ON team_members ("teamId")`,
    `CREATE INDEX IF NOT EXISTS idx_team_members_characterSpriteImageId ON team_members ("characterSpriteImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_team_member_stats_teamMemberId ON team_member_stats ("teamMemberId")`,
    `CREATE INDEX IF NOT EXISTS idx_team_member_stats_statImageId ON team_member_stats ("statImageId")`,
    `CREATE INDEX IF NOT EXISTS idx_team_member_skills_teamMemberId ON team_member_skills ("teamMemberId")`,
    `CREATE INDEX IF NOT EXISTS idx_team_member_skills_skillIconId ON team_member_skills ("skillIconId")`
];
