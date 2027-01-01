import type { TEventInEveryChapter } from "../../../types/dataParser/partyDash/stories/story.js";
import type { EventsInEveryChapterEntry } from "../../../types/models/party_dash/events.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";

export function parseStoryEventsInEveryChapter(eventsInEveryChapter: EventsInEveryChapterEntry[]): void {
	const storyId = `story-${storyTables.tables.stories.rows.length}`;

	for (const event of eventsInEveryChapter) {
		const parsedEvent: TEventInEveryChapter = {
			id: `event_in_every_chapter-${storyTables.tables.eventsInEveryChapter.rows.length}`,
			storyId,
			chapter: event.chapter,
			event: event.event,
			characterOfThePlayer: event.characterOfThePlayer,
			characterOfTheNPC: event.characterOfTheNPC,
			difficulty: event.difficulty
		};

		insertToTable(storyTables.tables.eventsInEveryChapter, parsedEvent.id, parsedEvent);
	}
}
