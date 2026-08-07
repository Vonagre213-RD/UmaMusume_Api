import type { Character } from "../../types/models/character.js";
import { createCharacterInfoboxPlaceholder } from "./create_character_infobox_placeholder.js";

export function createCharacterPlaceholderObject(): Character {

    return {
        name: "",
        main_page: {
        },
        irl_page: null,
        gallery_page: null
    }



}
