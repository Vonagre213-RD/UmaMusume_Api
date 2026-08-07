import type { Biography_Entry } from "./uma_main_page/biography.js";
import type { CharacterInfoBox } from "./uma_main_page/infobox.js";
import type { RelationshipEntry } from "./uma_main_page/relationship.js";
import type { SongDiscographyEntry } from "./uma_main_page/music.js";
import type { TriviaEntry } from "./uma_main_page/trivia.js";
import type { NameInOtherLanguages } from "./uma_main_page/names.js";
import type { StudentIntroductionCaption } from "./uma_main_page/student.js"
import type { MediaAppearanceEntry } from "./uma_main_page/media.js";
import type { GallerySection } from "./uma_gallery_/gallery.js";
import type { IrlPage } from "./irl_page/irl_page.js";

export interface Character {
    name: string;
    main_page: CharacterMainPage | null
    irl_page: IrlPage | null
    gallery_page: GallerySection[] | null
}


export type CharacterMainPage = {
    briefIntroduction?: string 
    biography?: Biography_Entry 
    appearance?: string[] 
    eventAppearances?: string[] 
    mediaAppearances?: MediaAppearanceEntry[] 
    relationships?: RelationshipEntry[] 
    songDiscography?: SongDiscographyEntry[] 
    trivia?: TriviaEntry[] 
    externalLinks?: string[]
    infobox?: CharacterInfoBox 
    pageCategories?: string[] 
    studentIntroduction?: StudentIntroductionCaption[]
    namesInOtherLanguages?: NameInOtherLanguages[]
}

export type {
    Biography_Entry,
    Introduction_Entry,
    Wikitable_Entry
} from "./uma_main_page/biography.js";

export type {
    CharacterInfoBox,
    InfoboxProfile,
    InfoboxNames,
    ThreeSizes,
    InfoboxImageEntry
} from "./uma_main_page/infobox.js";

export type { RelationshipEntry } from "./uma_main_page/relationship.js";
export type { TriviaEntry } from "./uma_main_page/trivia.js";
export type { SongDiscographyEntry, MusicAlbumEntry } from "./uma_main_page/music.js";
export type { MediaAppearanceEntry } from "./uma_main_page/media.js";
export type { NameInOtherLanguages } from "./uma_main_page/names.js";
export type { StudentIntroductionCaption } from "./uma_main_page/student.js";
