export type RawDictChoiceText = (string | null)[];

export type RawDictEventReward = (string | number | boolean | null | unknown[])[];

export type RawDictTrainingEventName = string | null;

export type RawDictTrainingEventNames = RawDictTrainingEventName[];

export type RawDictTrainingEventNamesById = Record<string, string>;

export type RawDictTrainingEventPair = [string, number];
