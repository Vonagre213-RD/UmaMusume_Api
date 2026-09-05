import type { TStoryEpisode } from "../../../types/dataParser/partyDash/stories/story.js";
import type { Episode } from "../../../types/models/party_dash/story.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parseStoryEpisodes(episodes: Episode[]): void {
    const storyId = `story-${storyTables.stories.rows.length}`;

    for (const episode of episodes) {
        const parsedEpisode: TStoryEpisode = {
            id: `story_episode-${storyTables.storyEpisodes.rows.length}`,
            storyId,
            episode: episode.episode,
            name: episode.name,
            text: episode.text
        };

        insertToTable(storyTables.storyEpisodes, parsedEpisode.id, parsedEpisode);
    }
}
