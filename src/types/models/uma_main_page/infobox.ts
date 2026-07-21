export type infobox_image_entry = {

    name: string,
    image_url: string,
    image_path: string,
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
