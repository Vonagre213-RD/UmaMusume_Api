import type { Character_InfoBox } from "../../types/models/uma_main_page/infobox.js";

export function create_character_infobox_placeholder() {
    const character_infobox: Character_InfoBox = {
        names: {
            english: null,
            korean: null,
            japanese: null,
            romaji: null,
            chinese_traditional: null,
            kana: null,
            chinese_simplified: null
        },
        title: null,
        infobox_images: [],
        profile: {
            birthday: null,
            dorm: null,
            height: null,
            three_sizes: {
                bust: null,
                waist: null,
                hips: null,
            },
            roommate: null,
            image_colors: null,
            emoji: null,
            calls_self: null,
            shoe_size: null,
            solo_song: null
        },
        voice: {
            voice_actor: null,
        },
    };

    return character_infobox;
}
