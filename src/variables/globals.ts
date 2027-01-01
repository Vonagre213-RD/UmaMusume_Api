import type { FranchiseMedia } from "../types/misc_types.js";
import type { Character } from "../types/models/character.js";

const UMAMUSUME_WIKI_BASE_URL = "https://umamusu.wiki";
const GAMETORA_BASE_URL = "https://gametora.com";
const GAMETORIA_MEDIA_BASE_URL = "https://media.gametora.com";
const GAMETORA_IMAGES_MEDIA_URL = "https://media.gametora.com/umamusume/skills/icon/"
const GAMETORA_SUPPORT_IMAGES_MEDIA_URL = "https://media.gametora.com/umamusume/supports/full/small/";
const GAMETORA_SUPPORT_FULL_IMAGES_MEDIA_URL = "https://media.gametora.com/umamusume/supports/full/";
const GAMETORA_TRAINEE_CARD_IMAGES_URL = "https://gametora.com/images/umamusume/characters/chara_stand_";
const GAMETORA_TRAINEE_AVATAR_IMAGES_URL = "https://media.gametora.com/umamusume/characters/portrait/trainee/256/";
const GAMETORA_ITEM_ICON_IMAGES_URL = "https://gametora.com/images/umamusume/items/item_icon_";
const GAMETORA_EPITHET_ICON_IMAGES_URL = "https://gametora.com/images/umamusume/icons/nickname_";
const GAMETORA_RACE_BANNER_IMAGES_URL = "https://media.gametora.com/umamusume/races/banners/";
const GAMETORA_RACE_GRADE_RIBBONS_URL = "https://media.gametora.com/images/umamusume/race_ribbons/";

const REGEX = {
    removeAllText: /[a-zA-Z: ()]/g,
    selectBracketsAndTextInside: /\[.\]/g,
    selectBracketsAndTextInsideGreedy: /\[.*\]/g,
    selectUntilAutoplay: /.*(?=\?autoplay)/,
    selectTextInsideParentheses: /\(([a-zA-Z ]*)\)/g,
    selectOnlyLettersOfText: /([A-Za-z])/g,
    selectTextAfterColon: /:(.*)/,
    selectTextBeforeColon: /(.*):/,
    selectParenthesesContent: /\(.*\)/,
    selectEmptyParentheses: /\(\)/,
    selectDotsAndSpaces: /[., ]/g,
    selectFParameter: /f=(.*?&)/,
    selectBeforeLastDash: /.?-(.*)/,
    selectLetters: /[a-zA-Z]/g,
    selectAfterColon: /:.*/g,
    selectCitations: /\[[^\]]+]/g,
    selectParentheses: /[()]/g,
    selectMajorWin: /Major win:(.*)/g,
    selectAfterDash: /- (.*)/,
    selectDigitBeforeColon: /([0-9]):/,
    selectRankImageName: /Rank_((.*)\.)/,
    selectFParameterValue: /f=([^&]+)/,
    selectLettersAndSpaces: /[a-zA-Z ]/g,
    selectLettersSpacesAndColons: /[a-zA-Z :]/g,
    selectLettersSpacesColonsUnderscoresAndDots: /[a-zA-Z :_.]/g,
    selectLettersSpacesDotsAndPercents: /[a-zA-Z .%]/g,
    selectLettersSpacesAndPercents: /[a-zA-Z %:]/g,
    selectLettersUnderscoresAndSpaces: /[a-zA-Z_ ]/g,
    selectLettersUnderscoresAndColons: /[a-zA-Z _:]/g,
    selectLettersSpacesAndParentheses: /[a-zA-Z ()]/g,
    selectLettersSpacesColonsBracesUnderscoresAndCommas: /[a-zA-Z :{}_,]/g,
    selectSquareBrackets: /[[\]]/g,
    selectClosingBracket: /()]/g,
    selectStatGainNumbers: /^[0-9][^0-9+\-/]+|[^0-9+\-/]+/g,
    selectWordCharactersAndSpaces: /[\w ]+/,
    selectChevronsParenthesesAndSpaces: /[❯() ]+/g,
    selectChevrons: /[❯]+/,
    selectStatNameAndValues: /([0-9 a-zA-Z]+)(.*)/,
    selectEffectNumberedPrefix: /Effect [0-9]:|Effect:/g,
    selectEffectLabel: /Effect [0-9]|Effect:/,
    selectEffectNameAndAmount: /(.*)(\(.*\))/,
    selectConditionsLabel: /Conditions:/,
    selectNumberedTriggerLabel: /Trigger [0-9].+/,
    selectTargetAfterColon: /.*: (.*)/,
    selectNameAfterLastSlash: /.*\/(.*)/,
    selectImageExtensions: /\.(png|jpg|jpeg|webp)/g,
    selectWidthParameterValue: /&width=(.*)/,
    selectWidthParameterSuffix: /width=.*/,
    selectBreakTags: /<br>|<\/br>/,
    selectUpToLastDot: /.*\./g,
    selectDotSpace: /\. /g
};

const SELECTORS = {
    backgroundParagraphs: "//div[h2[@id='Biography']]/following::*[preceding::*[1][self::h2[@id='Biography'] or self::table]]",
    extraInfoParagraphs: ".wikitable + div:not(div:has(h2#Appearance)) ~ p:not(.wikitable + div ~ div ~ p)",
    appearanceParagraphs: "div:has(> #Appearance) ~ p:not(div:has(> #Appearance) ~ div ~ p)",
    relationshipsItems: "div:has(> h2#Relationships) + ul",
    mediaAppearancesSections: "//div[h2[@id='Media_Appearances']]/following::div[preceding::h2[1][@id='Media_Appearances']]",

    infoboxTableBody: "table.infobox > tbody",
    infoboxFollowingParagraph: "table.infobox + p",
    characterTitleRow: "tr:has(th.infobox-title) + tr:has(th.infobox-subheader)",
    wikitableSiblings: ".wikitable + div",
    externalLinksItems: "div:has(h2#External_Links) + div > ol",
    eventAppearancesItems: "div:has(h2#Event_Appearances) + ul",
    triviaItems: "div:has(h2#Trivia) + ul",
    songDiscographyTable: "div:has(h2#Song_Discography) + table",
    namesInOtherLanguagesTable: "div:has(h2#Names_in_Other_Languages) + table",
    categoriesItems: "#catlinks > div:nth-child(1) ul a",
    studentIntroductionFigures: "div:has(>h2#Student_Introduction) ~ figure",

    noArticleText: ".noarticletext.mw-content-ltr",

    biographyWikitables: ".wikitable:not(div:has(h2#Song_Discography) ~ .wikitable)",
    irlIntroductionParagraph: ".irl-horse-quote-wrapper + p",
    irlReferencesList: "div:has(h2#References) + div > ol",

    gallerySections: "div:has(h2):has(+ ul)",
    sectionListItems: ":scope + ul > li",

    racing_careerMediaFigures: "//div[h2[@id='Racing_career']]/following::figure[preceding::h2[1][@id='Racing_career']]",
    racing_careerQuotes: "//div[h2[@id='Racing_career']]/following::blockquote[preceding::h2[1][@id='Racing_career']]",
    racing_careerSections: "//div[h2[@id='Racing_career']]/following-sibling::*[self::div[not(h2)][h3] or self::div[not(h2)][h4]][preceding::h2[1][@id='Racing_career']]",

    horseRelationshipsList: '//div[h2[@id="Relationships"]]/following::*[self::div[not(h2)]][preceding::h2[1][@id="Relationships"]]',
    raceRecordsTable: "div:has(h2#Race_Records) ~ div:has(table) > table",
    tableHeaderCells: "thead > tr > th",
    tableBodyRows: "tbody > tr",
    horseHonorsItems: "div:has(h2#Honors) + ul > li",
    horseNotesItems: "div:has(h2#Notes) + div > ol > li",
    retirementParagraphs: "//div[h2[@id='Retirement_and_Death' or @id='Retirement,_Breeding_Career_&_Death']]/following::p[preceding::h2[1][@id='Retirement_and_Death' or @id='Retirement,_Breeding_Career_&_Death']]",
    pedigreeTable: "div:has(h2#Pedigree) + table",
    breedingCareerParagraphs: '//div[h2[@id="Breeding_career"]]/following::p[preceding::h2[1][@id="Breeding_career"]]',
    retirement_and_breedingCareerParagraphs: '//div[h2[@id="Retirement_and_Breeding_Career" or @id="Retirement_&_Breeding_Career"]]/following::p[preceding::h2[1][@id="Retirement_and_Breeding_Career" or @id="Retirement_&_Breeding_Career"]]',
    retirement_paragraphs: '//div[h2[@id="Retirement"]]/following::p[preceding::h2[1][@id="Retirement"]]',

    irl_backgroundParagraphs: "//div[h2[@id='Background']]/following::p[preceding::h2[1][@id='Background']]",

    retirementAndDeathSection: '//div[h2[@id="Retirement,_Breeding_Career_&_Death" or @id="Retirement_and_Death"]]',
    retirementBreedingCareerSection: "//div[h2[@id='Retirement_&_Breeding_Career' or @id='Retirement_and_Breeding_Career']]",
    retirementBreedingCareerInformation: "//div[h2[@id='Retirement_&_Breeding_Career' or @id='Retirement_and_Breeding_Career']]/following-sibling::p[1]",
    retirement: "//div[h2[@id='Retirement']]/following-sibling::p[1]",

    infoboxMayorWins: "//tr[th[b[text()='Major wins']]]/following::td[1]",
    infoboxExternalLinksRows: "//tr[th[text()='External Links']]/following-sibling::tr[td]",

    racing_careerMedia: "div:has(h2#Racing_career) ~ figure",
    racing_careerQuotes_block: "div:has(h2#Racing_career) ~ blockquote",
    racing_careerSection: "h2#Racing_career",

    mediaAppearancesSection: "div:has(h2#Media_Appearances)",
    studentIntroductionSection: "div:has(h2#Student_Introduction)",
    triviaSection: "div:has(h2#Trivia)",
    backgroundSection: "div:has(h2#Background)",
    relationshipsSection: "div:has(h2#Relationships)",
    breedingCareerSection: "div:has(h2#Breeding_career)",
    breedingCareerInformation: "div:has(h2#Breeding_career) + p",

    breedingRecordsSection: "div:has(h3#BreedingRecords)",
    breedingRecordsTable: "div:has(h3#BreedingRecords) + p + table",
    breedingRecordsDescription: "div:has(h3#BreedingRecords) + p",
    breedingRecordsRows: "tr:has(td)",

    quoteInfoboxBlockquote: ".infobox + blockquote",
    blockquoteFollowingParagraph: "+ p",
    relationshipSubItems: "+ ul > li",

    videoEmbedLink: "a.embedvideo-loader__link",
    tabberPanel: ".tabber__panel",
    pageHeading: "h1#firstHeading",
    referenceText: ".reference-text",
    irlQuoteContent: ".irl-horse-quote-content",
    irlQuoteHeader: ".irl-horse-quote-header",
    irlQuoteRef: ".irl-horse-quote-ref",

    infoboxSilk: ".infobox .infobox-silk",
    tabberTabs: ".tabber__tabs > a",
    infoboxImageDescription: ".infobox tr:has(.infobox-image) + tr > td",
    nameOriginParagraph: "div:has(h2#Name_Origin) + p",
    iconBox: "div[class*='icon-box']",

    // Party Dash selectors
    synopsisParagraph: '//div[h2[@id="Synopsis"]]/following-sibling::p[1]',
    transcriptParagraph: '//div[h2[@id="Transcript"]]/following-sibling::p[1]',
    storyEpisodesDivs: "//div[h2[@id='Story']]/following-sibling::div[h3][preceding::h2[@id='Story']]",
    eventsInEveryChapterTable: "div:has(h2#Events_in_every_chapter) + table",
    rewardsDiv: "div:has(h2#Rewards) + table",
    tabberNav: "nav.tabber__tabs",
    slapdashStoryParagraphs: "//div[h2[@id='Story']]/following-sibling::p[preceding::h2[@id='Story']]",
    gameplayParagraph: "div:has(> h2#Gameplay) + p",
    partyDashBiographyParagraphs: "//div[h2[@id='Biography']]/following::p[preceding::h2[1][@id='Biography']]",
    skillsGamemodesDivs: '//div[h2[@id="Skills"]]/following-sibling::div[h3][preceding::h2[1][@id="Skills"]]',
    prologueSynopsisParagraph: "div:has(h2#Synopsis) + p",
    prologueCharactersDivs: "div:has(#Characters) ~ div .char-round-icon",
    aboutParagraph: "div:has(h2#About) + p",
    storiesList: "div:has(h2#Stories) + ul",
    partyDashInfoFigure: "figure + p",

    // Gamemode icon selectors
    hurtlingHurdlesIcon: "h3#Hurtling_Hurdles",
    blazingBasketsIcon: "h3#Blazing_Baskets",
    dodgeballDemolitionIcon: "h3#Dodgeball_Demolition",
    gourmetGauntletIcon: "h3#Gourmet_Gauntlet",
    gourmetGauntletServers: "div:has(> h3#Servers)",
    gourmetGauntletEaters: "div:has(> h3#Eaters)",
    specialDishesTable: "//div[h2[@id='Special_Dishes']]/following-sibling::table[1]",

    // IRL page section selectors
    notesSection: "div:has(h2#Notes)",
    honorsSection: "div:has(h2#Honors)",
    backgroundSectionDiv: "div:has(h2#Background)",
    racingCareerSectionDiv: "div:has(h2#Racing_career)",
    raceRecordsSection: "div:has(h2#RaceRecords)",
    breedingCareerSectionDiv: "div:has(h2#Breeding_career)",
    retirementAndDeathSectionDiv: "div:has(h2#Retirement_and_Death)",
    retirementBreedingCareerSectionDiv: "div:has(h2#Retirement_\\&_Breeding_Career)",
    nameOriginSection: "div:has(h2#Name_Origin)",
    pedigreeSection: "div:has(h2#Pedigree)",

    // Main page section selectors
    biographySection: "div:has(h2#Biography)",
    appearanceSection: "div:has(h2#Appearance)",
    triviaSectionDiv: "div:has(h2#Trivia)",
    eventAppearancesSection: "div:has(h2#Event_Appearances)",
    externalLinksSection: "div:has(h2#External_Links)",
    namesInOtherLanguagesSection: "div:has(h2#Names_in_Other_Languages)",
    songDiscographySection: "div:has(h2#Song_Discography)",
    relationshipsSectionDiv: "div:has(h2#Relationships)",
    mediaAppearancesSectionDiv: "div:has(h2#Media_Appearances)",
    studentIntroductionSectionDiv: "div:has(h2#Student_Introduction)",
    categoriesSection: "div:has(#catlinks)",

    linesTable: "div:has(#Lines) + table",
    infoboxTitleRow: "tr:has(th.infobox-title)",
    tableRowsExcludingHeader: "xpath=.//tr[not(parent::thead)]",

    skillTableRow: "div.skills_skill_table__ZoEHP > div",
    skillTooltip: ".skills_skill_tooltip__JIWMZ",
    tooltipWindow: ".tooltips_tooltip__NxFYo",
    evolutionNameElement: "span:has(div) > div",
    spanWithImage: "span:has(> img)",

    supportInfoboxTopInfo: "div.supports_infobox_top_info__0qnxE",
    supportInfoboxEffect: ".supports_infobox_effect__qEhCR",
    supportRowLevel: ".supports_row_level__jTnhB",
    supportHintStatText: ".supports_infobox_hint_stat_text__bN0yT",
    supportHintsContainer: ":scope + div + div > div",
    supportHintsLoadingSpinner: ":scope + div + div:has(span[style*='react-spinners-PropagateLoader-propogate-0'])",
    supportHintsStatGainBlocks: ":scope + div + div ~ div",
    statGainBlockSection: ":scope > div:nth-child(2) > div",
    eventSkillNamePath: ":scope > div:nth-child(2) > div:nth-child(1) > div:nth-child(2)",
    eventChoiceElements: ":scope > div > div:nth-child(2) > div",
    chainEventTooltipContent: "[data-tippy-root] .tippy-content > div",
    chainEventTooltipRoot: "[data-tippy-root]",
    normalFontWeightDiv: "div[style='font-weight: normal']",
    scenarioLinkCell: ".eventhelper_ecell__B48KX",
    choiceDataDivs: ":scope > div:not(.eventhelper_random_text__bpcCx)",
    choiceRandomNoteDiv: ":scope > div.eventhelper_random_text__bpcCx",

    supportCardListLinks: ":scope + div + div a",

    traineeInfoboxImage: ".characters_infobox_character_image__0XOd0",
    traineeNamesInfoboxRows: ".characters_infobox_top__Czjlp > div",
    playableCharacterListLinks: ":scope + div + div + div a",
    statBonusEntries: ":scope + div > div > div",
    innateSkillsSections: '//div[text()="Innate skills"]/following-sibling::div[not(preceding::div[text()="Awakening skills"])]',
    eventSkillsSections: '//div[text()="Skills from events"]/following-sibling::div[not(preceding::div[text()="Objectives"])]',
    awakeningSkillsSections: '//div[text()="Awakening skills"]/following-sibling::div[not(preceding::div[text()="Evolved skills"])]',

    itemsGridItems: ".items_item_grid__ePskG > div",
    itemNamesContainer: ":scope > div > div:nth-child(2) div",

    raceListContainer: ":scope + div + div > div > div",
    elementContainingImage: "*:has(img)",

    scenarioListContainer: ":scope + p + p + div > div",
    scenarioItemNameColumn: ":scope > div > div:nth-child(1)",

    epithetListContainer: ":scope + p + p + div + div > div > div",
    nicknameRow: "div[class*='titles_nickname_row__ryZIA']",

    skillTypesSections: "//div[h2[@id='Skill_Types']]/following-sibling::div[h3][preceding::h2[1]]",
    howToObtainParagraph: "div:has(h3#How_to_Obtain) + p",

    storyCharactersParagraphs: "//div[h2[@id='Characters']]/following-sibling::p[preceding::h2[@id='Characters']]",
    gamemodeGallerySection: "div:has(> h3#Gallery)",
    gamemodeGalleryItems: "div:has(> h3#Gallery) + ul > li",
    gamemodeCameosSection: "div:has(> h2#Cameos)",
    gamemodeCameosItems: "div:has(> h2#Cameos) + ul > li",
    gamemodeHowToPlaySections: '//div[h2[@id="How_to_Play"]]/following-sibling::div[h3][preceding::h2[1][@id="How_to_Play"]]',
    gamemodeHowToPlayParagraph: "div:has(h2#How_to_Play) + p",
    fieldEffectsTable: "//div[h2[@id='Field_Effects']]/following-sibling::table[1]",
    ballTypesTable: "//div[h2[@id='Ball_Types']]/following-sibling::table[1]",
    mainEventsStatsTable: "//div[h2[@id='Stats']]/following-sibling::table[1]",
    mainEventsItemsTable: "//div[h2[@id='Items']]/following-sibling::table[1]",
    endingRewardsParagraph: "//table[contains(@class,'wikitable')][1]/following-sibling::p[1]",
    partyDashInfoboxRows: ".infobox > tbody tr"
};

export const errors = "./data/webScrapper/reports/errors.json";
export const downloadedFilesList = "./data/temp/downloadedFilesList.json";
const PATHS = {
    webScrapper: {
        data: "./data/webScrapper",
        reports: "./data/webScrapper/reports",
        umasData: "./data/webScrapper/umas_data",
        partyDash: "./data/webScrapper/party_dash",
        skills: "./data/webScrapper/skills",
        supports: "./data/webScrapper/support",
        trainees: "./data/webScrapper/trainees",
        items: "./data/webScrapper/items",
        races: "./data/webScrapper/races",
        epithets: "./data/webScrapper/epithets",
        scenarios: "./data/webScrapper/scenarios"
    },
    parsedPaths: {
        characters: "./data/parsedData/characters",
        partyDash: "./data/parsedData/partyDash",
        supports: "./data/parsedData/supports",
        items: "./data/parsedData/items",
        races: "./data/parsedData/races",
        scenarios: "./data/parsedData/scenarios",
        epithets: "./data/parsedData/epithets",
        skills: "./data/parsedData/skills",
        trainees: "./data/parsedData/trainees",
        basicImages: "./data/parsedData/images"
    },
    databasePaths: {
        queries: "./data/database",
        database: "./data/database",
        tempData: "./data/temp"
    }
};

const BASERESOURCEPATH = "./resources/media";

const RESOURCESPATHS = {
    real_life: {
        silks: "/real_life/silks",
        infobox: "/real_life/infobox",
        racingCareer: "/real_life/racingCareer"
    },
    main_page: {
        infobox: "/main_page/infobox"
    },

    party_dash: {
        stories: "/party_dash/stories",
        gamemodes: "/party_dash/gamemodes",
        characterSkills: "/party_dash/skills",
        prologueStories: "/party_dash/prologueStories"
    },
    game: {
        skills: "/game/skills",
        scenarios: "/game/scenarios",
        characters: "/game/characters",
        rarities: "/game/rarities",
        supports: "/game/support",
        items: "/game/items",
        races: "/game/races",
        epithets: "/game/epithets"
    }
};

const FRANCHISES_URLS: {
    franchise: FranchiseMedia;
    urls: string[];
    original_length: number;
}[] = [];
const FRANCHISES_DATA: {
    franchise: FranchiseMedia;
    characters: Character[];
}[] = [];

export const notAllowedDataBaseParserSections: string[] = [];
export { BASERESOURCEPATH, FRANCHISES_DATA, FRANCHISES_URLS, GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, GAMETORA_SUPPORT_FULL_IMAGES_MEDIA_URL, GAMETORA_SUPPORT_IMAGES_MEDIA_URL, GAMETORA_TRAINEE_AVATAR_IMAGES_URL, GAMETORA_TRAINEE_CARD_IMAGES_URL, GAMETORA_ITEM_ICON_IMAGES_URL, GAMETORA_EPITHET_ICON_IMAGES_URL, GAMETORA_RACE_BANNER_IMAGES_URL, GAMETORA_RACE_GRADE_RIBBONS_URL, PATHS, REGEX, RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL, GAMETORA_IMAGES_MEDIA_URL };
