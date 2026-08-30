// many to one(TIrlPage)
export type TIrlTriviaEntry = {
    id: string;
    irlPageId: string | null;
    description: string;
    triviaEntryId: string | null;
};
