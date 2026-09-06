import type { TStory } from "../../../types/dataParser/partyDash/stories/story.js";
import type { PrologueStory, Story } from "../../../types/models/party_dash/story.js";
import { parsePrologueStory } from "./parsePrologueStory.js";
import { parseStoryChapters } from "./parseStoryChapters.js";
import { parseStoryEpisodes } from "./parseStoryEpisodes.js";
import { parseStoryEventsInEveryChapter } from "./parseStoryEventsInEveryChapter.js";
import { parseStoryImage } from "./parseStoryImage.js";
import { parseStoryRewards } from "./parseStoryRewards.js";
import { parseStoryTranscript } from "./parseStoryTranscript.js";
import { parseStoryTranscriptLines } from "./parseStoryTranscriptLines.js";
import { storyTables } from "./storyTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parsePartyDashStories(stories: (Story | PrologueStory)[]): void {
    for (const story of stories) {
        const parsedStory: TStory = {
            id: `story-${storyTables.stories.rows.length}`,
            storyImageId: null,
            sypnosis: story.sypnosis
        };

        if (storyIsPrologue(story)) {
            parsePrologueStory(story);
            insertToTable(storyTables.stories, parsedStory.id, parsedStory);
            continue;
        }

        if (story.storyImage) {
            parsedStory.storyImageId = parseStoryImage(story.storyImage);
        }

        if (story.transcript) {
            parseStoryTranscript(story.transcript);
        }
        if (story.transcriptLines) {
            parseStoryTranscriptLines(story.transcriptLines);
        }
        if (story.episodes) {
            parseStoryEpisodes(story.episodes);
        }
        if (story.chapters) {
            parseStoryChapters(story.chapters);
        }
        if (story.eventsInEveryChapter) {
            parseStoryEventsInEveryChapter(story.eventsInEveryChapter);
        }
        if (story.rewards) {
            parseStoryRewards(story.rewards);
        }

        insertToTable(storyTables.stories, parsedStory.id, parsedStory);
    }
}


function storyIsPrologue(story: Story | PrologueStory): story is PrologueStory {

    return !('rewards' in story)
}
