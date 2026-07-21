import type { Biography_Entry } from "./uma_main_page/biography.js";
import type { Character_InfoBox } from "./uma_main_page/infobox.js";
import type { Relationship_Entry } from "./uma_main_page/relationship.js";
import type { Song_Discography_Entry } from "./uma_main_page/music.js";
import type { Trivia_Entry } from "./uma_main_page/trivia.js";
import type { Name_In_Other_Languages } from "./uma_main_page/names.js";
import type { Student_Introduction_Caption } from "./uma_main_page/student.js"

export interface Character {
    name: string;
    main_page: Character_Main_Page | null
}


export type Character_Main_Page = {
    brief_introduction: string | null
    biography: Biography_Entry | null
    appearance: string[] | null
    event_appearances: string[] | null
    relationships: Relationship_Entry[] | null
    song_discography: Song_Discography_Entry[] | null
    trivia: Trivia_Entry[] | null
    external_links: string[] | null
    infobox: Character_InfoBox | null
    page_categories: string[] | null
    student_introduction: Student_Introduction_Caption[] | null
    names_in_other_languages: Name_In_Other_Languages[] | null
}

export type {
    Biography_Entry,
    Introduction_Entry,
    Wikitable_Entry
} from "./uma_main_page/biography.js";

export type {
    Character_InfoBox,
    Infobox_Profile,
    Infobox_Names,
    Three_Sizes,
    infobox_image_entry
} from "./uma_main_page/infobox.js";

export type { Relationship_Entry } from "./uma_main_page/relationship.js";
export type { Trivia_Entry } from "./uma_main_page/trivia.js";
export type { Song_Discography_Entry, Music_Album_Entry } from "./uma_main_page/music.js";
export type { Media_Appearance_Entry } from "./uma_main_page/media.js";
export type { Name_In_Other_Languages } from "./uma_main_page/names.js";
export type { Student_Introduction_Caption } from "./uma_main_page/student.js";
