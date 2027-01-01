import type { TAppearanceParagraph, TEventAppearances } from "../../../types/dataParser/character/mainPage/appearance.js";
import type { TBiography, TBiographyBackground, TIntroduction, TIntroductionDescriptionParagraph, TWikitableDescription, TWikitableEntry } from "../../../types/dataParser/character/mainPage/biography.js";
import type { TPageCategory } from "../../../types/dataParser/character/mainPage/categories.js";
import type { TExternalLinks } from "../../../types/dataParser/character/mainPage/externalLinks.js";
import type { TMainPage } from "../../../types/dataParser/character/mainPage/mainPage.js";
import type { TMediaAppearanceEntry, TMediaAppearanceParagraph } from "../../../types/dataParser/character/mainPage/media.js";
import type { TAlbum, TAlbum_Song, TSong, TSongDiscographyEntry } from "../../../types/dataParser/character/mainPage/music.js";
import type { TNameInOtherLanguage, TNameNote } from "../../../types/dataParser/character/mainPage/names.js";
import type { TRelationshipEntry, TRelationshipEntryCharacter, TRelationshipFact } from "../../../types/dataParser/character/mainPage/relationship.js";
import type { TStudentIntroduction } from "../../../types/dataParser/character/mainPage/student.js";
import type { TRelationshipTriviaLink, TTriviaEntry } from "../../../types/dataParser/character/mainPage/trivia.js";
import type { TCharacterInfoBox, TInfoboxImage, TInfoboxNames, TInfoboxProfile, TInfoboxVoice, TProfileImageColor, TProfileShoeSize, TProfileSoloSong, TThreeSizes } from "../../../types/dataParser/infobox.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type MainPageTableType = TTablesContainer & {
	tables: {
		songs: TTable<TSong>;
		albums: TTable<TAlbum>;
		infoboxNames: TTable<TInfoboxNames>;
		infoboxVoices: TTable<TInfoboxVoice>;
		threeSizes: TTable<TThreeSizes>;
		profileShoeSizes: TTable<TProfileShoeSize>;
		infoboxProfiles: TTable<TInfoboxProfile>;
		mainPages: TTable<TMainPage>;
		characterInfoBoxes: TTable<TCharacterInfoBox>;
		songDiscographyEntries: TTable<TSongDiscographyEntry>;
		albumSongLinks: TTable<TAlbum_Song>;
		biographies: TTable<TBiography>;
		appearanceParagraphs: TTable<TAppearanceParagraph>;
		eventAppearances: TTable<TEventAppearances>;
		mediaAppearanceEntries: TTable<TMediaAppearanceEntry>;
		relationshipEntries: TTable<TRelationshipEntry>;
		triviaEntries: TTable<TTriviaEntry>;
		externalLinks: TTable<TExternalLinks>;
		pageCategories: TTable<TPageCategory>;
		studentIntroductions: TTable<TStudentIntroduction>;
		namesInOtherLanguages: TTable<TNameInOtherLanguage>;
		infoboxImages: TTable<TInfoboxImage>;
		profileImageColors: TTable<TProfileImageColor>;
		profileSoloSongs: TTable<TProfileSoloSong>;
		biographyBackgrounds: TTable<TBiographyBackground>;
		wikitableEntries: TTable<TWikitableEntry>;
		introductions: TTable<TIntroduction>;
		mediaAppearanceParagraphs: TTable<TMediaAppearanceParagraph>;
		relationshipEntryCharacters: TTable<TRelationshipEntryCharacter>;
		relationshipFacts: TTable<TRelationshipFact>;
		nameNotes: TTable<TNameNote>;
		wikitableDescriptions: TTable<TWikitableDescription>;
		introductionDescriptions: TTable<TIntroductionDescriptionParagraph>;
		relationshipTriviaLinks: TTable<TRelationshipTriviaLink>;
	};
};

export const mainPageTables: MainPageTableType = {
	sectionName: "characters",
	tables: {
		songs: { rows: [], index: new Map(), sqlTableName: "songs", order: 0 },
		albums: { rows: [], index: new Map(), sqlTableName: "albums", order: 0 },
		infoboxNames: { rows: [], index: new Map(), sqlTableName: "infobox_names", order: 0 },
		infoboxVoices: { rows: [], index: new Map(), sqlTableName: "infobox_voices", order: 0 },
		threeSizes: { rows: [], index: new Map(), sqlTableName: "three_sizes", order: 0 },
		profileShoeSizes: { rows: [], index: new Map(), sqlTableName: "profile_shoe_sizes", order: 0 },
		infoboxProfiles: { rows: [], index: new Map(), sqlTableName: "infobox_profiles", order: 0 },
		mainPages: { rows: [], index: new Map(), sqlTableName: "main_pages", order: 1 },
		characterInfoBoxes: { rows: [], index: new Map(), sqlTableName: "character_info_boxes", order: 1 },
		songDiscographyEntries: { rows: [], index: new Map(), sqlTableName: "song_discography_entries", order: 1 },
		albumSongLinks: { rows: [], index: new Map(), sqlTableName: "album_song_links", order: 1 },
		biographies: { rows: [], index: new Map(), sqlTableName: "biographies", order: 2 },
		appearanceParagraphs: { rows: [], index: new Map(), sqlTableName: "appearance_paragraphs", order: 2 },
		eventAppearances: { rows: [], index: new Map(), sqlTableName: "event_appearances", order: 2 },
		mediaAppearanceEntries: { rows: [], index: new Map(), sqlTableName: "media_appearance_entries", order: 2 },
		relationshipEntries: { rows: [], index: new Map(), sqlTableName: "relationship_entries", order: 2 },
		triviaEntries: { rows: [], index: new Map(), sqlTableName: "trivia_entries", order: 2 },
		externalLinks: { rows: [], index: new Map(), sqlTableName: "external_links", order: 2 },
		pageCategories: { rows: [], index: new Map(), sqlTableName: "page_categories", order: 2 },
		studentIntroductions: { rows: [], index: new Map(), sqlTableName: "student_introductions", order: 2 },
		namesInOtherLanguages: { rows: [], index: new Map(), sqlTableName: "names_in_other_languages", order: 2 },
		infoboxImages: { rows: [], index: new Map(), sqlTableName: "infobox_images", order: 2 },
		profileImageColors: { rows: [], index: new Map(), sqlTableName: "profile_image_colors", order: 2 },
		profileSoloSongs: { rows: [], index: new Map(), sqlTableName: "profile_solo_songs", order: 2 },
		biographyBackgrounds: { rows: [], index: new Map(), sqlTableName: "biography_backgrounds", order: 3 },
		wikitableEntries: { rows: [], index: new Map(), sqlTableName: "wikitable_entries", order: 3 },
		introductions: { rows: [], index: new Map(), sqlTableName: "introductions", order: 0 },
		mediaAppearanceParagraphs: { rows: [], index: new Map(), sqlTableName: "media_appearance_paragraphs", order: 3 },
		relationshipEntryCharacters: { rows: [], index: new Map(), sqlTableName: "relationship_entry_characters", order: 3 },
		relationshipFacts: { rows: [], index: new Map(), sqlTableName: "relationship_facts", order: 3 },
		nameNotes: { rows: [], index: new Map(), sqlTableName: "name_notes", order: 3 },
		wikitableDescriptions: { rows: [], index: new Map(), sqlTableName: "wikitable_descriptions", order: 4 },
		introductionDescriptions: { rows: [], index: new Map(), sqlTableName: "introduction_descriptions", order: 1 },
		relationshipTriviaLinks: { rows: [], index: new Map(), sqlTableName: "relationship_trivia_links", order: 4 }
	}
};
