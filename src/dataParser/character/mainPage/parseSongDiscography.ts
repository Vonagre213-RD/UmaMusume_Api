import type { TAlbum, TAlbum_Song, TSong, TSongDiscographyEntry } from "../../../types/dataParser/character/mainPage/music.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseSongDiscography(mainPage: CharacterMainPage): void {
	if (mainPage.songDiscography) {
		for (const entry of mainPage.songDiscography) {
			const songDiscography: Partial<TSongDiscographyEntry> = {
				id: `song_discography_entry-${mainPageTables.tables.songDiscographyEntries.rows.length}`,
				type: entry.type
			};

			const song: TSong = {
				id: `song-${mainPageTables.tables.songs.rows.length}`,
				name: entry.songName
			};

			const songId = insertToTable(mainPageTables.tables.songs, song.name, song);

			songDiscography.songId = songId;

			insertToTable<TSongDiscographyEntry>(mainPageTables.tables.songDiscographyEntries, songDiscography.id!, songDiscography as TSongDiscographyEntry);

			for (const rawAlbum of entry.album) {
				const album: TAlbum = {
					id: `album-${mainPageTables.tables.albums.rows.length}`,
					name: rawAlbum
				};

				const albumId = insertToTable(mainPageTables.tables.albums, album.name, album);

				const Album_Song_Entry: TAlbum_Song = {
					id: `album_song-${mainPageTables.tables.albumSongLinks.rows.length}`,
					albumId: albumId,
					songId: songId
				};

				insertToTable<TAlbum_Song>(mainPageTables.tables.albumSongLinks, Album_Song_Entry.id, Album_Song_Entry);
			}
		}
	}
}
