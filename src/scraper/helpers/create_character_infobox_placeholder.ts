import type { CharacterInfoBox } from "../../types/models/uma_main_page/infobox.js";

export function createCharacterInfoboxPlaceholder(): CharacterInfoBox {
    const characterInfobox: CharacterInfoBox = {
        names: {
        },
        infoboxImages: [],
        profile: {
        },
        voice: {
            voiceActor: null,
        },
    };

    return characterInfobox;
}
