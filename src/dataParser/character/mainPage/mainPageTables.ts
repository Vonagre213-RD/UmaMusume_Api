import type { TTable } from "./tables.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import type { TBiography, TBiographyBackground, TWikitable_Entry, TWikitableDescription } from "../../../types/dataParser/character/mainPage/biography.js";
import type { TIntroduction, TIntroductionDescriptionParagraph } from "../../../types/dataParser/character/mainPage/introduction.js";
import type { TAppearanceParagraph, TEventAppearances } from "../../../types/dataParser/character/mainPage/appearance.js";
import type { TMediaAppearanceEntry, TMediaAppearanceParagraph } from "../../../types/dataParser/character/mainPage/media.js";
import type { TRelationshipEntry, TRelationship_Character } from "../../../types/dataParser/character/mainPage/relationship.js";
import type { TTriviaEntry, TRelationshipTriviaLink } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { TSongDiscographyEntry, TSong, TAlbum, TAlbum_Song } from "../../../types/dataParser/character/mainPage/music.js";
import type { TExternalLinks } from "../../../types/dataParser/character/mainPage/externalLinks.js";
import type { TPageCategory } from "../../../types/dataParser/character/mainPage/categories.js";
import type { TStudentIntroduction } from "../../../types/dataParser/character/mainPage/student.js";
import type { TNameInOtherLanguage, TNameNote } from "../../../types/dataParser/character/mainPage/names.js";
import type { TCharacterInfoBox,
    TInfoboxNames,
    TInfoboxProfile, TInfoboxImage, TInfoboxVoice, TProfileImageColor,
    TProfileSoloSong,
    TProfileShoeSize,
    TThreeSizes
} from "../../../types/dataParser/infobox.js";

export interface IMainPageTables {
    mainPages: TTable<TMainPage>;
    biographies: TTable<TBiography>;
    biographyBackgrounds: TTable<TBiographyBackground>;
    wikitableEntries: TTable<TWikitable_Entry>;
    wikitableDescriptions: TTable<TWikitableDescription>;
    introductions: TTable<TIntroduction>;
    introductionDescriptions: TTable<TIntroductionDescriptionParagraph>;
    appearanceParagraphs: TTable<TAppearanceParagraph>;
    eventAppearances: TTable<TEventAppearances>;
    mediaAppearanceEntries: TTable<TMediaAppearanceEntry>;
    mediaAppearanceParagraphs: TTable<TMediaAppearanceParagraph>;
    relationshipEntries: TTable<TRelationshipEntry>;
    relationshipCharacters: TTable<TRelationship_Character>;
    triviaEntries: TTable<TTriviaEntry>;
    relationshipTriviaLinks: TTable<TRelationshipTriviaLink>;
    songs: TTable<TSong>;
    songDiscographyEntries: TTable<TSongDiscographyEntry>;
    albums: TTable<TAlbum>;
    albumSongLinks: TTable<TAlbum_Song>;
    externalLinks: TTable<TExternalLinks>;
    pageCategories: TTable<TPageCategory>;
    studentIntroductions: TTable<TStudentIntroduction>;
    namesInOtherLanguages: TTable<TNameInOtherLanguage>;
    nameNotes: TTable<TNameNote>;
    characterInfoBoxes: TTable<TCharacterInfoBox>;
    infoboxNames: TTable<TInfoboxNames>;
    infoboxProfiles: TTable<TInfoboxProfile>;
    threeSizes: TTable<TThreeSizes>;
    profileImageColors: TTable<TProfileImageColor>;
    profileSoloSongs: TTable<TProfileSoloSong>;
    profileShoeSizes: TTable<TProfileShoeSize>;
    infoboxVoices: TTable<TInfoboxVoice>;
    infoboxImages: TTable<TInfoboxImage>;
}

export const mainPageTables: IMainPageTables = {
    mainPages: { rows: [], index: new Map(), sqlTableName: "main_pages" },
    biographies: { rows: [], index: new Map(), sqlTableName: "biographies" },
    biographyBackgrounds: { rows: [], index: new Map(), sqlTableName: "biography_backgrounds" },
    wikitableEntries: { rows: [], index: new Map(), sqlTableName: "wikitable_entries" },
    wikitableDescriptions: { rows: [], index: new Map(), sqlTableName: "wikitable_descriptions" },
    introductions: { rows: [], index: new Map(), sqlTableName: "introductions" },
    introductionDescriptions: { rows: [], index: new Map(), sqlTableName: "introduction_descriptions" },
    appearanceParagraphs: { rows: [], index: new Map(), sqlTableName: "appearance_paragraphs" },
    eventAppearances: { rows: [], index: new Map(), sqlTableName: "event_appearances" },
    mediaAppearanceEntries: { rows: [], index: new Map(), sqlTableName: "media_appearance_entries" },
    mediaAppearanceParagraphs: { rows: [], index: new Map(), sqlTableName: "media_appearance_paragraphs" },
    relationshipEntries: { rows: [], index: new Map(), sqlTableName: "relationship_entries" },
    relationshipCharacters: { rows: [], index: new Map(), sqlTableName: "relationship_characters" },
    triviaEntries: { rows: [], index: new Map(), sqlTableName: "trivia_entries" },
    relationshipTriviaLinks: { rows: [], index: new Map(), sqlTableName: "relationship_trivia_links" },
    songs: { rows: [], index: new Map(), sqlTableName: "songs" },
    songDiscographyEntries: { rows: [], index: new Map(), sqlTableName: "song_discography_entries" },
    albums: { rows: [], index: new Map(), sqlTableName: "albums" },
    albumSongLinks: { rows: [], index: new Map(), sqlTableName: "album_song_links" },
    externalLinks: { rows: [], index: new Map(), sqlTableName: "external_links" },
    pageCategories: { rows: [], index: new Map(), sqlTableName: "page_categories" },
    studentIntroductions: { rows: [], index: new Map(), sqlTableName: "student_introductions" },
    namesInOtherLanguages: { rows: [], index: new Map(), sqlTableName: "names_in_other_languages" },
    nameNotes: { rows: [], index: new Map(), sqlTableName: "name_notes" },
    characterInfoBoxes: { rows: [], index: new Map(), sqlTableName: "character_info_boxes" },
    infoboxNames: { rows: [], index: new Map(), sqlTableName: "infobox_names" },
    infoboxProfiles: { rows: [], index: new Map(), sqlTableName: "infobox_profiles" },
    threeSizes: { rows: [], index: new Map(), sqlTableName: "three_sizes" },
    profileImageColors: { rows: [], index: new Map(), sqlTableName: "profile_image_colors" },
    profileSoloSongs: { rows: [], index: new Map(), sqlTableName: "profile_solo_songs" },
    profileShoeSizes: { rows: [], index: new Map(), sqlTableName: "profile_shoe_sizes" },
    infoboxVoices: { rows: [], index: new Map(), sqlTableName: "infobox_voices" },
    infoboxImages: { rows: [], index: new Map(), sqlTableName: "infobox_images" }
};
