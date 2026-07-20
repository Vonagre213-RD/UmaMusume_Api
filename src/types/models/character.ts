export interface Character {
    name: string;
    main_page: Character_Main_Page | null
}


export type Character_Main_Page = {
    biography: Biography_Entry | null
    appearance: string[] | null
    event_appearances: string[] | null
    relationships: Relationship_Entry[] | null
    song_discography: Song_Discography_Entry[] | null
    trivia: Trivia_Entry[] | null
    external_links: string[] | null
    infobox: Character_InfoBox | null
    page_categories: string[] | null
    names_in_other_languages: Name_In_Other_Languages[] | null
}

export type Name_In_Other_Languages = {

    language: string,
    name: string,
    meaning: string,
    notes: string[]
}

export type Student_Introduction_Caption = {

    region: string,
    video_title: string,
    video_url: string,
    video_path: string,
    image_url: string,
    image_path: string,


}
export type Trivia_Entry = {
    description: string;
    facts: string[] | null

}

export type Song_Discography_Entry = {

    song_name: string;
    album: string[];
    type: string
}
export type infobox_image_entry = {

    name: string,
    image_url: string,
    image_path: string,
}

export type Biography_Entry = {

    quote: string | null;
    background: string[] | null;
    wikitable: Wikitable_Entry[] | null;
    introduction: Introduction_Entry | null


}

export type Introduction_Entry = {

    franchise: string,
    description: string[]

}
export type Relationship_Entry = {

    character_name: string[]
    description: string
    facts: string[] | null
}

export type Music_Album_Entry = {
    song_name: string,
    album: string

}

export type Media_Appearance_Entry = {
    media: string;
    appearances: string[]

}
export type Wikitable_Entry = {

    trait: string
    description: string[]
}

export interface Character_InfoBox {
    names: Infobox_Names;
    title: string | null;
    profile: Infobox_Profile | null;
    infobox_images: infobox_image_entry[];
    voice: {
        voice_actor: string | null;
    };
    [key: string]: any;
}

export type Infobox_Profile = {
    birthday: string | null;
    dorm: string | null;
    height: number | null;
    three_sizes: Three_Sizes | null;
    image_colors: string[] | null;
    shoe_size: number[] | null;
    roommate: string | null;
    emoji: string | null;
    calls_self: string | null;
    solo_song: string[] | null;
    [key: string]: any;
};

export type Infobox_Names = {
    english: string | null;
    korean: string | null;
    japanese: string | null;
    romaji: string | null;
    chinese_traditional: string | null;
    kana: string | null
    chinese_simplified: string | null;
    [key: string]: any;
};

export interface Three_Sizes {
    bust: number | null;
    waist: number | null;
    hips: number | null;
}

export function create_character_placeholder_object(): Character {

    return {
        name: "",
        main_page: {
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
