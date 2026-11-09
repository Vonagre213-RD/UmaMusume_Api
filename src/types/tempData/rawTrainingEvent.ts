export type RawEvrewStatusEffectTuple = [code: "ee"];

export type RawEvrewStatDeltaTuple = [
    statCode: "sp" | "st" | "po" | "gu" | "in" | "en" | "mo" | "pt" | string,
    delta: string
];

export type RawEvrewSkillHintTuple = [
    code: "sk",
    levelDelta: string,
    skillId: number
];

export type RawEvrewBondTuple = [
    code: "bo",
    bondDelta: string,
    targetCharId?: number
];

export type RawEvrewRewardTuple =
    | RawEvrewStatusEffectTuple
    | RawEvrewStatDeltaTuple
    | RawEvrewSkillHintTuple
    | RawEvrewBondTuple;

export type RawRewardId = number;

export type RawChoiceTuple = [
    rawChoiceId: number,
    rawRewardIds: RawRewardId[]
];

export type ASTConditionExpression = [
    operatorOrType: string,
    ...args: (string | number | number[] | (string | number)[])[]
];

export type ASTFlagConditionsTuple = [
    flagCode: 0,
    conditions: ASTConditionExpression[]
];

export type ASTFlagLimitTuple = [
    flagCode: 1,
    limit: number[]
];

export type ASTFlagCardOverridesTuple = [
    flagCode: 2,
    overrides: [cardId: number, eventTuple: RawEventTuple][]
];

export type ASTFlagMeaninglessChoicesTuple = [
    flagCode: 3,
    payload?: undefined | boolean
];

export type ASTFlagCategoryTypeTuple = [
    flagCode: 4,
    typeCode: "tf" | "ft" | "pd" | string
];

export type ASTFlagRelevantCharTuple = [
    flagCode: 5,
    charId: number
];

export type ASTFlagRepeatTuple = [
    flagCode: 6,
    payload?: undefined | boolean
];

export type ASTFlagRepeatChangesValuesTuple = [
    flagCode: 7,
    payload?: undefined | boolean
];

export type ASTFlagDidNotExistTuple = [
    flagCode: 8,
    patchTag: string
];

export type ASTFlagHistoryTuple = [
    flagCode: 9,
    history: [version: string, eventTuple: RawEventTuple][]
];

export type ASTFlagForceHasChoicesTuple = [
    flagCode: 10,
    payload?: undefined | boolean
];

export type ASTFlagAltTuple = [
    flagCode: 11,
    altEvent: RawEventTuple
];

export type ASTFlagNoteTuple = [
    flagCode: 12,
    noteText: string
];

export type ASTFlagAltPlacementTuple = [
    flagCode: 13,
    placements: [[pos: number, meta: unknown], eventTuple: RawEventTuple, ...rest: unknown[]][]
];

export type ASTFlagDisabledTuple = [
    flagCode: 14,
    payload?: undefined | boolean
];

export type ASTBooleanFlagTuple =
    | ASTFlagMeaninglessChoicesTuple
    | ASTFlagRepeatTuple
    | ASTFlagRepeatChangesValuesTuple
    | ASTFlagForceHasChoicesTuple
    | ASTFlagDisabledTuple;

export type ASTScalarFlagTuple =
    | ASTFlagCategoryTypeTuple
    | ASTFlagRelevantCharTuple
    | ASTFlagDidNotExistTuple
    | ASTFlagNoteTuple;

export type ASTConditionLimitFlagTuple =
    | ASTFlagConditionsTuple
    | ASTFlagLimitTuple;

export type ASTEventFlagTuple =
    | ASTFlagCardOverridesTuple
    | ASTFlagHistoryTuple
    | ASTFlagAltTuple
    | ASTFlagAltPlacementTuple;

export type RawASTFlagTuple =
    | ASTFlagConditionsTuple
    | ASTFlagLimitTuple
    | ASTFlagCardOverridesTuple
    | ASTFlagMeaninglessChoicesTuple
    | ASTFlagCategoryTypeTuple
    | ASTFlagRelevantCharTuple
    | ASTFlagRepeatTuple
    | ASTFlagRepeatChangesValuesTuple
    | ASTFlagDidNotExistTuple
    | ASTFlagHistoryTuple
    | ASTFlagForceHasChoicesTuple
    | ASTFlagAltTuple
    | ASTFlagNoteTuple
    | ASTFlagAltPlacementTuple
    | ASTFlagDisabledTuple
    | [flagCode: number, payload?: unknown];

export type RawEventTuple = [
    rawEventId: number,
    choices: RawChoiceTuple[],
    storyId: number | string,
    ...astFlags: RawASTFlagTuple[]
];

export type RawSsrTrainingEventEntry = [
    supportId: number,
    chainEvents: RawEventTuple[]
];

export type RawSrTrainingEventEntry = [
    supportId: number,
    chainEvents: RawEventTuple[]
];

export type RawSharedTrainingEventEntry = [
    charId: number,
    randomEvents: RawEventTuple[]
];

export type RawFriendTrainingEventEntry = [
    supportId: number,
    passiveEvents: RawEventTuple[],
    introUnlockEvent: RawEventTuple[],
    outingEvents: RawEventTuple[]
];

export type RawGroupTrainingEventEntry = [
    supportId: number,
    memberCharIds: number[],
    mainGroupEvents: RawEventTuple[],
    memberEvents: RawEventTuple[]
];

export type RawCharTrainingEventEntry = [
    charId: number,
    growthAndPrefs: unknown[],
    careerEvents: RawEventTuple[],
    recreationEvents: RawEventTuple[],
    secretEvents: RawEventTuple[],
    meta: unknown[]
];

export type RawCharCardTrainingEventEntry = [
    cardId: number,
    costumeEvents: RawEventTuple[]
];

export type RawScenarioTrainingEventEntry = [
    scenarioId: number,
    mechanicsEvents: RawEventTuple[],
    milestoneEvents: RawEventTuple[]
];

export type RawTrainingEvent =
    | RawSsrTrainingEventEntry
    | RawSrTrainingEventEntry
    | RawSharedTrainingEventEntry
    | RawFriendTrainingEventEntry
    | RawGroupTrainingEventEntry
    | RawCharTrainingEventEntry
    | RawCharCardTrainingEventEntry
    | RawScenarioTrainingEventEntry
    | [id: number, events: RawEventTuple[], ...rest: unknown[]];
