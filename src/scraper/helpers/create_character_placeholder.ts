import type { Character } from "../../types/models/character.js";
import { create_character_infobox_placeholder } from "./create_character_infobox_placeholder.js";

export function create_character_placeholder_object(): Character {

    return {
        name: "",
        main_page: {
            brief_introduction: null,
            student_introduction: null,
            biography: null,
            infobox: create_character_infobox_placeholder(),
            event_appearances: null,
            relationships: null,
            song_discography: null,
            trivia: null,
            external_links: null,
            page_categories: null,
            names_in_other_languages: null,
            appearance: null
        }
    }

  

}
