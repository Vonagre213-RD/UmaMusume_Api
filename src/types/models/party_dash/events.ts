export type PartyDashDificulty = "Maiden" | "Normal";

export type EventsInEveryChapterEntry = {
    chapter: number;
    event: string;
    characterOfThePlayer: string;
    characterOfTheNPC: string;
    dificulty: PartyDashDificulty;

    [key: string]: unknown;
};

export type RewardsEntry = {
    chapter: number;
    matchCompletion: string;
    storyCompletionFirstTime: string;
    matchCompletionFirstTIme: string;
};
