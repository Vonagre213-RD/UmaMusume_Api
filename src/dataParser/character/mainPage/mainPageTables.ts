import type { TAppearanceParagraph, TEventAppearances } from "../../../types/dataParser/character/mainPage/appearance.js";
import type { TBiography, TBiographyBackground, TWikitable_Entry, TWikitableDescription } from "../../../types/dataParser/character/mainPage/biography.js";
import type { TPageCategory } from "../../../types/dataParser/character/mainPage/categories.js";
import type { TExternalLinks } from "../../../types/dataParser/character/mainPage/externalLinks.js";
import type { TIntroduction, TIntroductionDescriptionParagraph } from "../../../types/dataParser/character/mainPage/introduction.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import type { TMediaAppearanceEntry, TMediaAppearanceParagraph } from "../../../types/dataParser/character/mainPage/media.js";
import type { TAlbum, TAlbum_Song, TSong, TSongDiscographyEntry } from "../../../types/dataParser/character/mainPage/music.js";
import type { TNameInOtherLanguage, TNameNote } from "../../../types/dataParser/character/mainPage/names.js";
import type { TRelationship_Character, TRelationshipEntry } from "../../../types/dataParser/character/mainPage/relationship.js";
import type { TStudentIntroduction } from "../../../types/dataParser/character/mainPage/student.js";
import type { TRelationshipTriviaLink, TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { TCharacterInfoBox, TInfoboxImage, TInfoboxNames, TInfoboxProfile, TInfoboxVoice, TProfileImageColor, TProfileShoeSize, TProfileSoloSong, TThreeSizes } from "../../../types/dataParser/infobox.js";
import type { TTable, TTablesContainer } from "./tables.js";

export interface IMainPageTables extends TTablesContainer {
	tables: {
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
	};
}

export const mainPageTables: IMainPageTables = {
	sectionName: "characters",
	tables: {
		mainPages: { rows: [], index: new Map(), sqlTableName: "main_pages", order: 2 },
		biographies: { rows: [], index: new Map(), sqlTableName: "biographies", order: 1 },
		biographyBackgrounds: { rows: [], index: new Map(), sqlTableName: "biography_backgrounds", order: 2 },
		wikitableEntries: { rows: [], index: new Map(), sqlTableName: "wikitable_entries", order: 2 },
		wikitableDescriptions: { rows: [], index: new Map(), sqlTableName: "wikitable_descriptions", order: 3 },
		introductions: { rows: [], index: new Map(), sqlTableName: "introductions", order: 0 },
		introductionDescriptions: { rows: [], index: new Map(), sqlTableName: "introduction_descriptions", order: 1 },
		appearanceParagraphs: { rows: [], index: new Map(), sqlTableName: "appearance_paragraphs", order: 3 },
		eventAppearances: { rows: [], index: new Map(), sqlTableName: "event_appearances", order: 3 },
		mediaAppearanceEntries: { rows: [], index: new Map(), sqlTableName: "media_appearance_entries", order: 3 },
		mediaAppearanceParagraphs: { rows: [], index: new Map(), sqlTableName: "media_appearance_paragraphs", order: 4 },
		relationshipEntries: { rows: [], index: new Map(), sqlTableName: "relationship_entries", order: 0 },
		relationshipCharacters: { rows: [], index: new Map(), sqlTableName: "relationship_characters", order: 1 },
		triviaEntries: { rows: [], index: new Map(), sqlTableName: "trivia_entries", order: 3 },
		relationshipTriviaLinks: { rows: [], index: new Map(), sqlTableName: "relationship_trivia_links", order: 4 },
		songs: { rows: [], index: new Map(), sqlTableName: "songs", order: 0 },
		songDiscographyEntries: { rows: [], index: new Map(), sqlTableName: "song_discography_entries", order: 1 },
		albums: { rows: [], index: new Map(), sqlTableName: "albums", order: 0 },
		albumSongLinks: { rows: [], index: new Map(), sqlTableName: "album_song_links", order: 1 },
		externalLinks: { rows: [], index: new Map(), sqlTableName: "external_links", order: 3 },
		pageCategories: { rows: [], index: new Map(), sqlTableName: "page_categories", order: 3 },
		studentIntroductions: { rows: [], index: new Map(), sqlTableName: "student_introductions", order: 3 },
		namesInOtherLanguages: { rows: [], index: new Map(), sqlTableName: "names_in_other_languages", order: 3 },
		nameNotes: { rows: [], index: new Map(), sqlTableName: "name_notes", order: 4 },
		characterInfoBoxes: { rows: [], index: new Map(), sqlTableName: "character_info_boxes", order: 2 },
		infoboxNames: { rows: [], index: new Map(), sqlTableName: "infobox_names", order: 0 },
		infoboxProfiles: { rows: [], index: new Map(), sqlTableName: "infobox_profiles", order: 1 },
		threeSizes: { rows: [], index: new Map(), sqlTableName: "three_sizes", order: 0 },
		profileImageColors: { rows: [], index: new Map(), sqlTableName: "profile_image_colors", order: 2 },
		profileSoloSongs: { rows: [], index: new Map(), sqlTableName: "profile_solo_songs", order: 2 },
		profileShoeSizes: { rows: [], index: new Map(), sqlTableName: "profile_shoe_sizes", order: 0 },
		infoboxVoices: { rows: [], index: new Map(), sqlTableName: "infobox_voices", order: 0 },
		infoboxImages: { rows: [], index: new Map(), sqlTableName: "infobox_images", order: 3 }
	}
};
