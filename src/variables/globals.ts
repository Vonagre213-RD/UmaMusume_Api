
const BASE_URL = "https://umamusu.wiki"

const REGEX = {

    select_brackets_and_text_inside: /\[.\]/g,
    select_until_autoplay: /.*(?=\?autoplay)/,
    select_text_inside_parentesis: /\(([a-zA-Z ]*)\)/g,
    select_only_letters_of_text: /([A-Za-z])/g
}

const SELECTORS = {

    character_background_paragraphs: "blockquote ~  *:not(.wikitable ~ *):not(table)",
    character_extra_info_paragraphs: ".wikitable + div:not(div:has(h2#Appearance)) ~ p:not(.wikitable + div ~ div ~ p)",
    character_appearance_paragraphs: "div:has(> #Appearance) ~ p:not(div:has(> #Appearance) ~ div ~ p)",
    character_relationships_list:"div:has(> h2#Relationships) + ul",
    character_media_appearances_media_name_divs: "div:has(> h2#Media_Appearances) ~ div:not(div:has(h2#Event_Appearances) ~ div, div:has(h2#Event_Appearances))",

    infobox_table_body: "table.infobox > tbody",
    character_title_row: "tr:has(th.infobox-title) + tr:has(th.infobox-subheader)",
    wikitable_extra_info_div: ".wikitable + div",
    external_links_list: "div:has(h2#External_Links) + div > ol",
    event_appearances_list: "div:has(h2#Event_Appearances) + ul",
    trivia_list: "div:has(h2#Trivia) + ul",
    song_discography_table: "div:has(h2#Song_Discography) + table",
    names_in_other_languages_table: "div:has(h2#Names_in_other_languages) + table",
    categories_list: "#catlinks > div > ul",
    student_introduction_figures: "div:has(>h2#Student_Introduction) ~ figure"
}



export { BASE_URL, REGEX, SELECTORS}
