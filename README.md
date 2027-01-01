# UmaMusume Wiki Scraper and API

![Node.js](https://img.shields.io/badge/Node.js-22.5%2B-339933?logo=nodedotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white) ![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white) ![pnpm](https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white) ![Playwright](https://img.shields.io/badge/Playwright-1.61-2EAD33?logo=playwright&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white) ![sharp](https://img.shields.io/badge/sharp-0.35-9999FF?logo=npm&logoColor=white) ![Biome](https://img.shields.io/badge/Biome-2.5-60A5FA?logo=biome&logoColor=white)

Scrapes Uma Musume data from the wiki and Gametora, parses it, builds a SQLite database, downloads the images and serves it all through a local REST API.

This project wouldn't have been possible without the data offered by [Uma Musume Wiki](https://umamusu.wiki) and [Gametora](https://gametora.com). Please GO AND SUPPORT <3 both sites.

<a href="https://umamusu.wiki"><img src="public/images/UmaMusumePrettyWiki.png" alt="Uma Musume Wiki" width="70"></a><br>
<a href="https://gametora.com"><img src="public/images/gametoraLogo.png" alt="Gametora" width="200"></a>

>took me like 6 months to finish the first version version because I've been too lazy

note: Really liked doing this program (when I wasn't being lazy) pretty cool, also useful atleast in my case since I like doing random things and this api provides me with ton of data I can use without internet.


## Requirements

- Node.js 22.5 or newer (the project uses `node:sqlite`)
- pnpm
- Playwright browsers like chromium (though no need to worry, it downloads automatically when downloading playwright dependency)
- make sure to have enough storage if you use the local storage, this program downloads images in your disk, if not it still serves the public urls from the original sources

## Installation

```
pnpm install
```

## Configuration

Everything is driven by `config.json` in the project root. If the file is missing or broken, the built-in defaults are used. It has six top-level sections:

### `customSectionsConfig`

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `detailedSupportBonusesData` | boolean | `false` | Keeps the support bonus data in full detail when parsing (not read by the code yet). |
| `forceTypesDictionaryCreation` | boolean | `false` | Forces the types dictionary to be recreated on the next run (not read by the code yet). |
| `serverPort` | number | `4208` | Port the API server listens on. |

### `config`

General options for scraping and downloading.

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `onlyServer` | boolean | `false` | Skips every pipeline stage (scraping, parsing, database, images) and only starts the API server. |
| `updateGametoraData` | boolean | `false` | When on, every gametora data file is downloaded again on the next run; when off, only the missing files are downloaded. |
| `bestQualityImages` | boolean | `false` | Visits the wiki file page while scraping to pick the full-size version of each image. Slower, since it costs an extra page visit per image. |
| `convertImagesToWebp` | boolean | `true` | Converts downloaded images to webp. The original file is deleted after a successful conversion; `.webp` and `.gif` files are never converted. |
| `imageQuality` | `"low"` \| `"medium"` \| `"high"` \| `"max"` | `"max"` | Which resolution to pick from the wiki file page (used when `bestQualityImages` is on). |
| `headless` | boolean | `true` | Runs the Playwright browser headless during scraping. |
| `defaultTimeoutTime` | number | `120000` | Timeout in milliseconds for browser operations. |
| `fileDownloadingAttempts` | number | `3` | How many times a single download is retried before it counts as failed. |
| `errorsPrintLevels` | `"All"` or array | `[]` | Which errors are printed to the console: `"All"` prints every one, an array prints only those levels (`"Intended"`, `"warning"`, `"error"`), an empty array prints none. |

### `webInformationScraper`

The scraping stage. `enabled` turns the whole stage on or off and `maxTasks` sets how many scraping tasks run at once. Each data section has its own switch:

| Section | Fields | Description |
| --- | --- | --- |
| `franchiseMedia`, `partyDash`, `supports`, `trainees`, `items`, `races`, `scenarios`, `epithets`, `skills` | `scrape`, `maxPages` | `scrape` includes the section in the next run, `maxPages` limits how many pages are walked. |

### `dataParser`

| Field | Type | Description |
| --- | --- | --- |
| `enabled` | boolean | Parses the raw scraped JSON into the normalized tables. |

### `databaseCreator`

Builds `data/database/database.sqlite` from the parsed data. `enabled` turns the stage on or off, and each section (`franchiseMedia`, `partyDash`, `supports`, `trainees`, `items`, `races`, `scenarios`, `epithets`, `skills`) has its own `enabled` flag so single sections can be left out of the database.

### `imagesDownloader`

| Field | Type | Description |
| --- | --- | --- |
| `enabled` | boolean | Downloads every image referenced in the `basic_images` table. |
| `maxTasks` | number | How many downloads run at once. |

A typical run only enables the stages you need — for example, only `imagesDownloader` to re-download the images without touching the database.

## Running

```
pnpm dev
```

This compiles with `tsc` and runs `dist/main.js`. The stages run in order:

1. Scrape (if enabled)
2. Parse (if enabled)
3. Create database (if enabled)
4. Download images (if enabled)
5. Start the API server

Errors from every stage are written to `data/webScrapper/reports/errors.json`.

## Data layout

- `data/webScrapper/` — raw scraped JSON
- `data/parsedData/` — normalized data after parsing
- `data/database/database.sqlite` — the SQLite database
- `resources/media/` — downloaded images

## API

The server starts at the end of the pipeline and listens on `http://localhost:4208` (change the port with `customSectionsConfig.serverPort` in `config.json`). All endpoints are GET and take query parameters, not path parameters. Responses are JSON objects built from the database tables with their relations nested.

### Response types

The TypeScript types for the API responses live in `src/types/api/`, one file per section (`character.ts`, `trainee.ts`, `support.ts`, `skill.ts`, `scenario.ts`, `race.ts`, `partyDash.ts`, `item.ts`, `epithet.ts`, `basicImage.ts`) and are exported as `Api*` types. They only depend on each other, so you can copy them into your own program and use them to type the responses. (they won't look like the ones in the scrapper, I tried to make them similar but it would make the code even bigger than it is now, and also pretty hard)

### General

| Endpoint | Description |
| --- | --- |
| `GET /` | Health check |
| `GET /search?q=` | Search names across characters, trainees, supports, skills, items, epithets, races, scenarios, teams and horses. Returns `[{ section, id, name }]` |

### Characters

| Endpoint | Description |
| --- | --- |
| `GET /characters` | All characters, full data |
| `GET /characters?id=` | One character by id |
| `GET /characters?name=` | One character by name |
| `GET /characters/franchises` | List of franchise names |
| `GET /characters/franchise?name=` | All characters of a franchise |
| `GET /characters/gallery?id=` | Gallery of a character |
| `GET /characters/gallery/section?id=&section=` | One gallery section by name |
| `GET /characters/irl?id=` | IRL page of a character |
| `GET /characters/pedigree?id=` | Horse pedigree of a character (5 generations) |

### Party Dash

| Endpoint | Description |
| --- | --- |
| `GET /partyDash` | All party dash data, full data |
| `GET /partyDash?id=` | One party dash by id |
| `GET /partyDash/mainPage?id=` | Main page only |
| `GET /partyDash/stories?id=` | All stories of a dash |
| `GET /partyDash/story?id=` | One story by its id |
| `GET /partyDash/story/transcript?id=` | Transcript of a story (blocks, line blocks, episodes) |
| `GET /partyDash/prologue?id=` | Prologue of a dash |
| `GET /partyDash/teams?id=` | All teams of a dash |
| `GET /partyDash/team?name=` | One team by name |
| `GET /partyDash/characters` | All party dash characters |
| `GET /partyDash/character?name=` | One party dash character by name |
| `GET /partyDash/gamemodes?id=` | Gamemodes of a dash |

### Trainees

| Endpoint | Description |
| --- | --- |
| `GET /trainees` | All trainees, full data |
| `GET /trainees?id=` | One trainee by id |
| `GET /trainees?name=` | One trainee by name |
| `GET /trainees/skills?id=` | Skills of a trainee |
| `GET /trainees/objectives?id=` | Objectives of a trainee |
| `GET /trainees/evolutions?id=` | Evolutions of a trainee |
| `GET /trainees/aptitudes?id=` | Aptitudes of a trainee |
| `GET /trainees/stats?id=` | Initial stats per star level |

### Supports

| Endpoint | Description |
| --- | --- |
| `GET /supports` | All supports, full data |
| `GET /supports?id=` | One support by id |
| `GET /supports?name=` | One support by name |
| `GET /supports/effects?id=` | Effect levels of a support |
| `GET /supports/events?id=` | Event sections of a support |
| `GET /supports/statGains?id=` | Stat gain blocks of a support |
| `GET /supports/hintSkills?id=` | Hint skills of a support |

### Skills

| Endpoint | Description |
| --- | --- |
| `GET /skills` | All skills, full data |
| `GET /skills?id=` | One skill by id |
| `GET /skills?name=` | One skill by name |
| `GET /skills/triggers?id=` | Trigger groups of a skill |
| `GET /skills/variants?id=` | Variants of a skill |
| `GET /skills/obtentions?id=` | How the skill is obtained |
| `GET /skills/scenarios?id=` | Scenarios of a skill |

### Races

| Endpoint | Description |
| --- | --- |
| `GET /races` | All races, full data |
| `GET /races?id=` | One race by id |
| `GET /races?name=` | One race by name |
| `GET /races?grade=&surface=&distance=` | Filtered races (combinable) |

### Scenarios

| Endpoint | Description |
| --- | --- |
| `GET /scenarios` | All scenarios, full data |
| `GET /scenarios?id=` | One scenario by id |
| `GET /scenarios?name=` | One scenario by name |
| `GET /scenarios/stats?id=` | Stat caps of a scenario |
| `GET /scenarios/links?id=` | Links of a scenario |

### Items

| Endpoint | Description |
| --- | --- |
| `GET /items` | All items, full data |
| `GET /items?id=` | One item by id |
| `GET /items?name=` | One item by name |
| `GET /items/uses?id=` | Uses of an item |
| `GET /items/howToGet?id=` | How to get an item |

### Epithets

| Endpoint | Description |
| --- | --- |
| `GET /epithets` | All epithets, full data |
| `GET /epithets?id=` | One epithet by id |
| `GET /epithets?name=` | One epithet by name |
| `GET /epithets?character=&rank=` | Filtered epithets (combinable) |
| `GET /epithets/conditions?id=` | Conditions of an epithet |

### Horses

| Endpoint | Description |
| --- | --- |
| `GET /horses` | All horses, full data |
| `GET /horses?id=` | One horse by id |
| `GET /horses?name=` | One horse by name |

### Images

| Endpoint | Description |
| --- | --- |
| `GET /images` | All image records, full data |
| `GET /images?id=` | One image record by id |
| `GET /images?name=` | One image record by name |

## Project structure

- `src/scraper/` — web scraping (Playwright)
- `src/dataParser/` — parses raw scraped JSON into normalized tables
- `src/databaseParsing/` — builds the SQLite database from parsed data
- `src/imagesDownloader/` — downloads and converts images
- `src/server/` — Express API
  - `server.ts` — app setup and database connection
  - `routes/` — one file per section
  - `helpers/` — object building and filtering helpers
  - `middleware/` — async handler wrapper
- `src/variables/` — configuration, table definitions and SQL queries
- `src/types/` — shared types

## To-do

The pending tasks are tracked in [to-do.md](to-do.md).
