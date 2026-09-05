import type { TEventInEveryChapter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { EventsInEveryChapterEntry } from "../../../types/models/party_dash/events.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parseStoryEventsInEveryChapter(eventsInEveryChapter: EventsInEveryChapterEntry[]): void {
    const storyId = `story-${storyTables.stories.rows.length}`;

    for (const event of eventsInEveryChapter) {
        const parsedEvent: TEventInEveryChapter = {
            id: `event_in_every_chapter-${storyTables.eventsInEveryChapter.rows.length}`,
            storyId,
            chapter: event.chapter,
            event: event.event,
characterOfThePlayer: event.characterOfThePlayer,
            characterOfTheNPC: event.characterOfTheNPC,
            dificulty: event.dificulty
        };

        insertToTable(storyTables.eventsInEveryChapter, parsedEvent.id, parsedEvent);
    }
}
