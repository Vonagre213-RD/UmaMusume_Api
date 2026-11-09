import type {
    AltFlagType,
    BooleanFlagType,
    CharIdFlagType,
    ConditionLimitFlagType,
    ConditionsTupleType,
    EventFlagType,
    HistoryFlagType,
    LimitFlagType,
    NoteFlagType,
    OverrideFlagType,
    ParsedFlag,
    PatchTagFlagType,
    PlacementFlagType,
    ScalarFlagType,
    TypeCodeFlagType
} from "../../types/supports/support.js";
import type {
    ASTBooleanFlagTuple,
    ASTConditionLimitFlagTuple,
    ASTEventFlagTuple,
    ASTFlagAltPlacementTuple,
    ASTFlagAltTuple,
    ASTFlagCardOverridesTuple,
    ASTFlagCategoryTypeTuple,
    ASTFlagConditionsTuple,
    ASTFlagDidNotExistTuple,
    ASTFlagHistoryTuple,
    ASTFlagLimitTuple,
    ASTFlagNoteTuple,
    ASTFlagRelevantCharTuple,
    ASTScalarFlagTuple,
    RawASTFlagTuple,
    RawEventTuple
} from "../../types/tempData/rawTrainingEvent.js";
import { parseTupleEvent } from "./getSupportEvents.js";

export function parseBooleanFlag(tuple: ASTBooleanFlagTuple): BooleanFlagType {
    return {
        flagId: tuple[0],
        payload: tuple[1],
    };
}

export function parseScalarFlag(tuple: ASTScalarFlagTuple): ScalarFlagType {
    switch (tuple[0]) {
        case 4:
            return parseTypeCodeFlag(tuple);
        case 5:
            return parseCharIdFlag(tuple);
        case 8:
            return parsePatchTagFlag(tuple);
        case 12:
            return parseNoteFlag(tuple);
    }
}

export function parseConditionLimitFlag(tuple: ASTConditionLimitFlagTuple): ConditionLimitFlagType {
    switch (tuple[0]) {
        case 0:
            return parseConditionsTuple(tuple);
        case 1:
            return parseLimitFlag(tuple);
    }
}

export function parseEventFlag(tuple: ASTEventFlagTuple): EventFlagType {
    switch (tuple[0]) {
        case 2:
            return parseOverrideFlag(tuple);
        case 9:
            return parseHistoryFlag(tuple);
        case 11:
            return parseAltFlag(tuple);
        case 13:
            return parsePlacementFlag(tuple);
    }
}

function parseTypeCodeFlag(tuple: ASTFlagCategoryTypeTuple): TypeCodeFlagType {
    return {
        flagId: tuple[0],
        typeCode: tuple[1],
    };
}

function parseCharIdFlag(tuple: ASTFlagRelevantCharTuple): CharIdFlagType {
    return {
        flagId: tuple[0],
        charId: tuple[1],
    };
}

function parsePatchTagFlag(tuple: ASTFlagDidNotExistTuple): PatchTagFlagType {
    return {
        flagId: tuple[0],
        patchTag: tuple[1],
    };
}

function parseNoteFlag(tuple: ASTFlagNoteTuple): NoteFlagType {
    return {
        flagId: tuple[0],
        note: tuple[1],
    };
}

function parseConditionsTuple(tuple: ASTFlagConditionsTuple): ConditionsTupleType {
    if (tuple[1] === null) {
        return { flagId: tuple[0], flagData: [] };
    }

    const flagData: ConditionsTupleType["flagData"] = tuple[1].map((e) => {
        return {
            shortName: e[0],
            parameters: e.slice(1),
        };
    });
    const parsedType: ConditionsTupleType = {
        flagId: tuple[0],
        flagData: flagData,
    };
    return parsedType;
}

function parseLimitFlag(tuple: ASTFlagLimitTuple): LimitFlagType {
    return {
        flagId: tuple[0],
        limits: tuple[1],
    };
}

function parseOverrideFlag(tuple: ASTFlagCardOverridesTuple): OverrideFlagType {
    return {
        flagId: tuple[0],
        overrides: tuple[1].map((entry) => {
            return {
                cardId: entry[0],
                event: parseTupleEvent(entry[1]),
            };
        }),
    };
}

function parseHistoryFlag(tuple: ASTFlagHistoryTuple): HistoryFlagType {
    return {
        flagId: tuple[0],
        history: tuple[1].map((entry) => {
            return {
                version: entry[0],
                event: parseTupleEvent(entry[1]),
            };
        }),
    };
}

function parseAltFlag(tuple: ASTFlagAltTuple): AltFlagType {
    return {
        flagId: tuple[0],
        altEvent: parseTupleEvent(tuple[1]),
    };
}

function parsePlacementFlag(tuple: ASTFlagAltPlacementTuple): PlacementFlagType {
    return {
        flagId: tuple[0],
        placements: tuple[1].map((placement) => {
            return {
                position: placement[0][0],
                meta: placement[0][1],
                event: parseTupleEvent(placement[1]),
                rest: placement.slice(2),
            };
        }),
    };
}

export function parseEventFlags(tuple: RawEventTuple): ParsedFlag[] {
    const flags: ParsedFlag[] = [];

    for (const flag of tuple.slice(3) as RawASTFlagTuple[]) {
        switch (flag[0]) {
            case 3:
            case 6:
            case 7:
            case 10:
            case 14:
                flags.push(parseBooleanFlag(flag as ASTBooleanFlagTuple));
                break;
            case 4:
            case 5:
            case 8:
            case 12:
                flags.push(parseScalarFlag(flag as ASTScalarFlagTuple));
                break;
            case 0:
            case 1:
                flags.push(parseConditionLimitFlag(flag as ASTConditionLimitFlagTuple));
                break;
            case 2:
            case 9:
            case 11:
            case 13:
                flags.push(parseEventFlag(flag as ASTEventFlagTuple));
                break;
        }
    }

    return flags;
}