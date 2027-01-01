import type { TGalleryPage, TGallerySection, TGallerySectionImage } from "../../../types/dataParser/character/galleryPage/gallery.js";
import type { Character } from "../../../types/models/character.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { galleryPageTables } from "../../../variables/dataParserTables/character/galleryPageTables.js";

export function parseGallery(character: Character): string | null {
	if (!character.gallery_page) {
		return null;
	}

	const characterId = charactersIdReference.get(character.name) ?? "character-0";

	const galleryPage: TGalleryPage = {
		id: `gallery_page-${galleryPageTables.tables.galleryPages.rows.length}`,
		characterId
	};

	insertToTable(galleryPageTables.tables.galleryPages, galleryPage.id, galleryPage);

	for (const section of character.gallery_page) {
		const gallerySection: TGallerySection = {
			id: `gallery_section-${galleryPageTables.tables.gallerySections.rows.length}`,
			galleryPageId: galleryPage.id,
			sectionName: section.sectionName
		};

		insertToTable(galleryPageTables.tables.gallerySections, gallerySection.id, gallerySection);

		for (const image of section.galleryEntries) {
			const basicImageId = InsertImage(null, image.name, image.path, image.url);

			const gallerySectionImage: TGallerySectionImage = {
				id: `gallery_section_image-${galleryPageTables.tables.gallerySectionImages.rows.length}`,
				sectionId: gallerySection.id,
				basicImageId
			};

			insertToTable(galleryPageTables.tables.gallerySectionImages, gallerySectionImage.id, gallerySectionImage);
		}
	}

	return galleryPage.id;
}
