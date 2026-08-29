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
import type { TBasicImage } from "../../../types/dataParser/basicImage.js";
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
    basicImages: TTable<TBasicImage>;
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
    mainPages: { rows: [], index: new Map() },
    biographies: { rows: [], index: new Map() },
    biographyBackgrounds: { rows: [], index: new Map() },
    wikitableEntries: { rows: [], index: new Map() },
    wikitableDescriptions: { rows: [], index: new Map() },
    introductions: { rows: [], index: new Map() },
    introductionDescriptions: { rows: [], index: new Map() },
    appearanceParagraphs: { rows: [], index: new Map() },
    eventAppearances: { rows: [], index: new Map() },
    mediaAppearanceEntries: { rows: [], index: new Map() },
    mediaAppearanceParagraphs: { rows: [], index: new Map() },
    relationshipEntries: { rows: [], index: new Map() },
    relationshipCharacters: { rows: [], index: new Map() },
    triviaEntries: { rows: [], index: new Map() },
    relationshipTriviaLinks: { rows: [], index: new Map() },
    songs: { rows: [], index: new Map() },
    songDiscographyEntries: { rows: [], index: new Map() },
    albums: { rows: [], index: new Map() },
    albumSongLinks: { rows: [], index: new Map() },
    externalLinks: { rows: [], index: new Map() },
    pageCategories: { rows: [], index: new Map() },
    studentIntroductions: { rows: [], index: new Map() },
    namesInOtherLanguages: { rows: [], index: new Map() },
    nameNotes: { rows: [], index: new Map() },
    basicImages: { rows: [], index: new Map() },
    characterInfoBoxes: { rows: [], index: new Map() },
    infoboxNames: { rows: [], index: new Map() },
    infoboxProfiles: { rows: [], index: new Map() },
    threeSizes: { rows: [], index: new Map() },
    profileImageColors: { rows: [], index: new Map() },
    profileSoloSongs: { rows: [], index: new Map() },
    profileShoeSizes: { rows: [], index: new Map() },
    infoboxVoices: { rows: [], index: new Map() },
    infoboxImages: { rows: [], index: new Map() }
};
