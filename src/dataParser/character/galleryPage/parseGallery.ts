import type { Character } from "../../../types/models/character.js";
import type { TGalleryPage, TGallerySection, TGallerySectionImage } from "../../../types/dataParser/character/galleryPage/gallery.js";
import { charactersIdReference } from "../../dataIndexing/dataIndexing.js";
import { galleryPageTables } from "./galleryPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import InsertImage from "../../helpers/insertImage.js";

export function parseGallery(character: Character): string | null {
    if (!character.gallery_page) {
        return null;
    }

    const characterId = charactersIdReference.get(character.name) ?? "character-0";

    const galleryPage: TGalleryPage = {
        id: `gallery_page-${galleryPageTables.galleryPages.rows.length}`,
        characterId
    };

    insertToTable(galleryPageTables.galleryPages, galleryPage.id, galleryPage);

    for (const section of character.gallery_page) {
        const gallerySection: TGallerySection = {
            id: `gallery_section-${galleryPageTables.gallerySections.rows.length}`,
            galleryPageId: galleryPage.id,
            sectionName: section.sectionName
        };

        insertToTable(galleryPageTables.gallerySections, gallerySection.id, gallerySection);

        for (const image of section.galleryEntries) {
            const basicImageId = InsertImage(null, image.name, image.path, image.url);

            const gallerySectionImage: TGallerySectionImage = {
                id: `gallery_section_image-${galleryPageTables.gallerySectionImages.rows.length}`,
                sectionId: gallerySection.id,
                basicImageId
            };

            insertToTable(galleryPageTables.gallerySectionImages, gallerySectionImage.id, gallerySectionImage);
        }
    }

    return galleryPage.id;
}
