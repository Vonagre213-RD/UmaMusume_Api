export const GAMETORA_WORD_WEIGHTS = new Map<string, number>([
    ["cute", 1],
    ["bouncy", 4],
    ["tasty", 5],
    ["little", 9],
    ["fluffy", 17],
    ["bunny", 24],
    ["sushi", 31],
    ["bubbly", 33],
    ["neko", 69],
    ["petal", 77]
]);

const wordWeight = (word: string): number => GAMETORA_WORD_WEIGHTS.get(word) || 0;

export const EVENT_SALTS = new Map<"eventName" | "choiceText", number>([
    ["eventName", wordWeight("bouncy") + wordWeight("bubbly") + wordWeight("neko")],
    ["choiceText", wordWeight("tasty") + wordWeight("little") + wordWeight("petal")]
]);

export const EVENT_OFFSETS = new Map<"event" | "choice" | "reward", number>([
    ["event", wordWeight("fluffy") + wordWeight("neko")],
    ["choice", wordWeight("bouncy") + wordWeight("bunny")],
    ["reward", wordWeight("tasty") + wordWeight("sushi")]
]);
