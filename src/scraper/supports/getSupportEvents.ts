import type {
    ChainEvent,
    SupportEventChoice,
    SupportEventReward,
    SupportEventSectionName,
    SupportEventsSection
} from "../../types/supports/support.js";
import type { RawCharacterCard } from "../../types/tempData/rawCharacterCard.js";
import type { RawSupportCard } from "../../types/tempData/rawSupportCard.js";
import type { RawChoiceTuple, RawEventTuple } from "../../types/tempData/rawTrainingEvent.js";
import { CHAR_CARD_EVENT_SECTION_NAME, CHAR_EVENT_SECTION_NAMES } from "../../variables/charEventSections.js";
import { EVENT_OFFSETS, EVENT_SALTS } from "../../variables/eventSalts.js";
import { EVREW_CODES } from "../../variables/evrewCodes.js";
import { gameTemporalData } from "../../variables/gameTemporalData.js";
import { gametoraEventsTextDecoder } from "../helpers/textDecoder.js";
import { parseEventFlags } from "./flags.js";

const eventNameOffset = EVENT_OFFSETS.get("event")!;

export default function getSupportEvents(rawCard: RawSupportCard | RawCharacterCard): SupportEventsSection[] {
    const sources: { title: SupportEventSectionName; tuple: RawEventTuple }[] = [];

    if ("card_id" in rawCard) {
        const charEntry = gameTemporalData.trainingEventsChar.find((e) => e[0] === rawCard.char_id);
        if (charEntry) {
            for (const [slot, name] of CHAR_EVENT_SECTION_NAMES) {
                sources.push(...charEntry[slot].map((tuple) => ({ title: name, tuple })));
            }
        }

        const cardEntry = gameTemporalData.trainingEventsCharCard.find((e) => e[0] === rawCard.card_id);
        if (cardEntry) {
            sources.push(...cardEntry[1].map((tuple) => ({ title: CHAR_CARD_EVENT_SECTION_NAME, tuple })));
        }
    } else {
        switch (rawCard.type) {
            case "friend": {
                const entry = gameTemporalData.trainingEventsFriend.find((e) => e[0] === rawCard.char_id);
                if (entry) {
                    sources.push(...[entry[2], entry[3]].flat().map((tuple) => ({ title: "Outing Events", tuple })));
                    sources.push(...entry[1].map((tuple) => ({ title: "Random Events", tuple })));
                }
                break;
            }
            case "group": {
                const entry = gameTemporalData.trainingEventsGroup.find((e) => e[0] === rawCard.support_id);
                if (entry) {
                    sources.push(...entry[2].map((tuple) => ({ title: "Outing Events", tuple })));
                    sources.push(...entry[3].map((tuple) => ({ title: "Special Events", tuple })));
                }
                break;
            }
            default: {
                if (rawCard.rarity === 3) {
                    const entry = gameTemporalData.trainingEventsSsr.find((e) => e[0] === rawCard.support_id);
                    if (entry) {
                        sources.push(...entry[1].map((tuple) => ({ title: "Chain Events", tuple })));
                    }
                }
                if (rawCard.rarity === 2) {
                    const entry = gameTemporalData.trainingEventsSr.find((e) => e[0] === rawCard.support_id);
                    if (entry) {
                        sources.push(...entry[1].map((tuple) => ({ title: "Chain Events", tuple })));
                    }
                }

                const shared = gameTemporalData.trainingEventsShared.find((e) => e[0] === rawCard.char_id);
                if (shared) {
                    sources.push(...shared[1].map((tuple) => ({ title: "Random Events", tuple })));
                }
                break;
            }
        }
    }

    const grouped = Object.groupBy(sources.filter((source) => source.tuple), (source) => source.title);

    return Object.entries(grouped).map(([name, group]) => ({
        name,
        events: group!.map((source) => parseTupleEvent(source.tuple))
    }));
}

export function parseTupleEvent(tuple: RawEventTuple): ChainEvent {
    const eventNames = getEventNames(tuple[0]);
    const choices = getEventChoicesData(tuple[1]);

    const event: ChainEvent = {
        id: tuple[0] - eventNameOffset,
        names: eventNames,
        hasChoices: choices.some((choice) => choice.rawChoiceId !== 28),
        choices: choices,
        rawEventId: tuple[0],
        storyId: Number(tuple[2]),
        flags: parseEventFlags(tuple)
    };
    return event;
}

function getEventNames(eventId: number) {
    const jaNames = gameTemporalData.teNamesJa[eventId - eventNameOffset] ?? "";
    const enNames = gameTemporalData.teNamesEn[eventId - eventNameOffset] ?? null;
    const twNames = gameTemporalData.teNamesZhTw[eventId - eventNameOffset] ?? null;
    const koNames = gameTemporalData.teNamesKo[eventId - eventNameOffset] ?? null;

    return {
        ja: gametoraEventsTextDecoder(jaNames, EVENT_SALTS.get("eventName")!),
        en: enNames ? gametoraEventsTextDecoder(enNames, EVENT_SALTS.get("eventName")!) : null,
        zh_tw: twNames ? gametoraEventsTextDecoder(twNames, EVENT_SALTS.get("eventName")!) : null,
        ko: koNames ? gametoraEventsTextDecoder(koNames, EVENT_SALTS.get("eventName")!) : null
    };
}

function getEventChoicesData(eventChoicesId: RawChoiceTuple[]) {
    if (!Array.isArray(eventChoicesId)) return [];

    const choices: SupportEventChoice[] = [];
    const choicesTextJa = gameTemporalData.choiceTextsJa;
    const evrew = gameTemporalData.evrew;

    for (const rawChoice of eventChoicesId) {
        const choiceRawText = choicesTextJa[rawChoice[0] - EVENT_OFFSETS.get("choice")!];
        const rawRewards = rawChoice[1].map((rc) => evrew[rc - EVENT_OFFSETS.get("reward")!]);
        const isAutomatic = rawChoice[0] === 28;

        const choice: SupportEventChoice = {
            rawChoiceId: rawChoice[0],
            choiceIndex: rawChoice[0] - EVENT_OFFSETS.get("choice")!,
            optionText: isAutomatic ? "automatic" : gametoraEventsTextDecoder(choiceRawText!, EVENT_SALTS.get("choiceText")!),
            rewards: rawRewards.map((r, i) => getRewardByType(r as string[], rawChoice[1][i]!))
        };

        choices.push(choice);
    }

    return choices
}

function getRewardByType(rawReward: string[], rawRewardId: number) {
    const parameters = rawReward.length;

    const reward: SupportEventReward = {
        type: EVREW_CODES.get(rawReward[0]!)!,
        value: Number(rawReward[1]),
        rawRewardId: rawRewardId
    };

    if (parameters === 3 && rawReward[0] === "bo") {
        reward.targetCardId = Number(rawReward[2]);
    }
    if (parameters === 3 && rawReward[0] === "sk") {
        reward.skillId = Number(rawReward[2]);
    }

    return reward;
}
