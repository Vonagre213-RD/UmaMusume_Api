import type { TGalleryPage, TGallerySection, TGallerySectionImage } from "../../../types/dataParser/character/galleryPage/gallery.js";
import type { TTable, TTablesContainer } from "../mainPage/tables.js";

export interface IGalleryPageTables extends TTablesContainer {
	tables: {
		galleryPages: TTable<TGalleryPage>;
		gallerySections: TTable<TGallerySection>;
		gallerySectionImages: TTable<TGallerySectionImage>;
	};
}

export const galleryPageTables: IGalleryPageTables = {
	sectionName: "characters",
	tables: {
		galleryPages: { rows: [], index: new Map(), sqlTableName: "gallery_pages", order: 1 },
		gallerySections: { rows: [], index: new Map(), sqlTableName: "gallery_sections", order: 2 },
		gallerySectionImages: { rows: [], index: new Map(), sqlTableName: "gallery_section_images", order: 3 }
	}
};
