export interface GallerySection {

    sectionName: string;
    galleryEntries: GalleryEntry[]

}

export type GalleryEntry = {

    url: string;
    path: string
    mediaName: string;
}
