// many to one (TPartyDash)
export type TTeam = {
    id: string;
    name: string;
    teamStory: string | null;
    description: string;
};

// many to one (TTeam)
export type TTeamMember = {
    id: string;
    teamId: string;
    characterSpriteImageId: string;
    biography: string;
};

// many to one (TTeamMember) and one to one (TBasicImage)
export type TTeamMemberStat = {
    id: string;
    teamMemberId: string;
    name: string;
    rank: string;
    statImageId: string;
};

// many to one (TTeamMember) and one to one (TBasicImage)
export type TTeamMemberSkill = {
    id: string;
    teamMemberId: string;
    mainEvent: string;
    name: string;
    type: string | null;
    description: string;
    skillIconId: string;
};
