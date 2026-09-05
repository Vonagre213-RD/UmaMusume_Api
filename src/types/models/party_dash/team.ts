import type { PartyDashCharacter } from "./character.js";

export type Team = {
    name: string;
    teamStory: string | null;
    description: string;
    members: PartyDashCharacter[];
};
