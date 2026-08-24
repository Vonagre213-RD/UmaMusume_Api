import type { FranchiseMedia } from "../types/misc_types.js";
import type { Character } from "../types/models/character.js";

const UMAMUSUME_WIKI_BASE_URL = "https://umamusu.wiki";
const GAMETORA_BASE_URL = "https://gametora.com";
const GAMETORIA_MEDIA_BASE_URL = "https://media.gametora.com";

const REGEX = {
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
    selectFParameterValue: /f=([^&]+)/
};

const SELECTORS = {
    //concat with the id of the section, (this must be following a locator of that for example locator('div:has(section)').locator(sectionHasContent+[@id='section_id'])   )
    //Just noticed this thing doesn't work waaaa
    sectionHasContent: "//*/following-sibling::*[not[h2]]/preceding::h2[1]",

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
    categoriesItems: "#catlinks > div > ul",
    studentIntroductionFigures: "div:has(>h2#Student_Introduction) ~ figure",

    noArticleText: ".noarticletext.mw-content-ltr",

    biographyWikitables: ".wikitable:not(div:has(h2#Song_Discography) ~ .wikitable)",
    irlIntroductionParagraph: ".irl-horse-quote-wrapper + p",
    irlReferencesList: "div:has(h2#References) + div > ol",

    gallerySections: "div:has(h2):has(+ ul)",
    sectionListItems: "+ ul > li",

    racing_careerMediaFigures: "//div[h2[@id='Racing_career']]/following::figure[preceding::h2[1][@id='Racing_career']]",
    racing_careerQuotes: "//div[h2[@id='Racing_career']]/following::blockquote[preceding::h2[1][@id='Racing_career']]",
    racing_careerSections: "//div[h2[@id='Racing_career']]/following-sibling::*[self::div[not(h2)][h3] or self::div[not(h2)][h4]][preceding::h2[1][@id='Racing_career']]",

    horseRelationshipsList: '//div[h2[@id="Relationships"]]/following::*[self::div[not(h2)]][preceding::h2[1][@id="Relationships"]]',
    raceRecordsTable: "div:has(h2#RaceRecords) ~ div:has(table) > table",
    tableHeaderCells: "thead > tr > th",
    tableBodyRows: "tbody > tr",
    horseHonorsItems: "div:has(h2#Honors) + ul > li",
    horseNotesItems: "div:has(h2#Notes) + div > ol > li",
    retirementParagraphs: "//div[h2[@id='Retirement_and_Death' or @id='Retirement,_Breeding_Career_&_Death']]/following::p[preceding::h2[1][@id='Retirement_and_Death' or @id='Retirement,_Breeding_Career_&_Death']]",
    pedigreeTable: "div:has(h2#Pedigree) + table",
    breedingCareerParagraphs: '//div[h2[@id="Breeding_career"]]/following::p[preceding::h2[1][@id="Breeding_career"]]',
    retirement_and_breedingCareerParagraphs: '//div[h2[@id="Retirement_and_Breeding_Career" or @id="Retirement_&_Breeding_Career"]]/following::p[preceding::h2[1][@id="Retirement_and_Breeding_Career" or @id="Retirement_&_Breeding_Career"]]',

    irl_backgroundParagraphs: "//div[h2[@id='Background']]/following::p[preceding::h2[1][@id='Background']]",

    retirementAndDeathSection: '//div[h2[@id="Retirement,_Breeding_Career_&_Death" or @id="Retirement_and_Death"]]',
    retirementBreedingCareerSection: "//div[h2[@id='Retirement_&_Breeding_Career' or @id='Retirement_and_Breeding_Career']]",
    retirementBreedingCareerInformation: "//div[h2[@id='Retirement_&_Breeding_Career' or @id='Retirement_and_Breeding_Career']]/following-sibling::p[1]",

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
    tabberPanel: "article.tabber__panel",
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
    rewardsDiv: "div:has(h2#Rewards)",
    tabberNav: "nav.tabber__tabs",
    slapdashStoryParagraphs: "//div[h2[@id='Story']]/following-sibling::p[preceding::h2[@id='Story']]",
    gameplayParagraph: "div:has(> h2#Gameplay) + p",
    partyDashBiographyParagraphs: "//div[h2[@id='Biography']]/following::p[preceding::h2[1][@id='Biography']]",
    skillsGamemodesDivs: '//div[h2[@id="Skills"]]/following-sibling::div[h3][preceding::h2[1][@id="Skills"]]',
    prologueSynopsisParagraph: "div:has(h2#Synopsis) + p",
    prologueCharactersDivs: '//div[h3[@id="Characters"]]/following-sibling::div[preceding::h3[1][@id="Characters"]]',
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
    categoriesSection: "div:has(#catlinks)"
};

const PATHS = {
    data: "./data",
    reports: "./data/reports",
    errors: "./data/reports/errors.json",
    umasData: "./data/umasData",
    partyDashData: "./data/party_dash",
    skills: "./data/skills",
    supports: "./data/support",
    trainees: "./data/trainees",
    items: "./data/items",
    races: "./data/races",
    epithets: "./data/epithets",
    scenarios: "./data/scenarios"
};

const BASERESOURCEPATH = "resources/media";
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
        gamemodes: "/party_dash/gamemodes"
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

export { BASERESOURCEPATH, FRANCHISES_DATA, FRANCHISES_URLS, GAMETORA_BASE_URL, GAMETORIA_MEDIA_BASE_URL, PATHS, REGEX, RESOURCESPATHS, SELECTORS, UMAMUSUME_WIKI_BASE_URL };
