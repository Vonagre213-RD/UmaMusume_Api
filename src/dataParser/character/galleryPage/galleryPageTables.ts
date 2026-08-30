import type { TTable } from "../mainPage/tables.js";
import type { TGalleryPage, TGallerySection, TGallerySectionImage } from "../../../types/dataParser/character/galleryPage/gallery.js";

export interface IGalleryPageTables {
    galleryPages: TTable<TGalleryPage>;
    gallerySections: TTable<TGallerySection>;
    gallerySectionImages: TTable<TGallerySectionImage>;
}

export const galleryPageTables: IGalleryPageTables = {
    galleryPages: { rows: [], index: new Map() },
    gallerySections: { rows: [], index: new Map() },
    gallerySectionImages: { rows: [], index: new Map() }
};
