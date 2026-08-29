import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TAlbum, TAlbum_Song, TSong, TSongDiscographyEntry } from "../../../types/dataParser/character/mainPage/music.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseSongDiscography(mainPage: CharacterMainPage): void {
    if (mainPage.songDiscography) {
        for (const entry of mainPage.songDiscography) {
            const songDiscography: Partial<TSongDiscographyEntry> = {
                id: `song_discography_entry-${mainPageTables.songDiscographyEntries.rows.length}`,
                type: entry.type
            };

            const song: TSong = {
                id: `song-${mainPageTables.songs.rows.length}`,
                name: entry.songName
            };

            const songId = insertToTable(mainPageTables.songs, song.name, song);

            songDiscography.songId = songId;

            insertToTable<TSongDiscographyEntry>(mainPageTables.songDiscographyEntries, songDiscography.id!, songDiscography as TSongDiscographyEntry);

            for (const rawAlbum of entry.album) {
                const album: TAlbum = {
                    id: `album-${mainPageTables.albums.rows.length}`,
                    name: rawAlbum
                };

                const albumId = insertToTable(mainPageTables.albums, album.name, album);

                const Album_Song_Entry: TAlbum_Song = {
                    id: `album_song-${mainPageTables.albumSongLinks.rows.length}`,
                    albumId: albumId,
                    songId: songId
                };

                insertToTable<TAlbum_Song>(mainPageTables.albumSongLinks, Album_Song_Entry.id, Album_Song_Entry);
            }
        }
    }
}
