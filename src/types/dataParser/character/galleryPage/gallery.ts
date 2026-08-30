// one to one (TCharacter)
export type TGalleryPage = {
    id: string;
    characterId: string;
};

// many to one (TGalleryPage)
export type TGallerySection = {
    id: string;
    galleryPageId: string;
    sectionName: string;
};

// many to one (TGallerySection) and one to one (TBasicImage)
export type TGallerySectionImage = {
    id: string;
    sectionId: string;
    basicImageId: string;
};
