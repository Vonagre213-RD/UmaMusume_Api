import type { Page } from "playwright";
import type { GallerySection } from "../../types/models/uma_gallery_/gallery.js";
import { isOk } from "../../types/result.js";
import scrapeUmaGallery from "./scrape_uma_gallery.js";

//I have no idea why I did this at all
//I don't remember why I wrote that
export async function scrapeGalleryPage(page: Page): Promise<GallerySection[] | null> {
    const gallery = await scrapeUmaGallery(page);

    if (!isOk(gallery)) {
        return null;
    }

    return gallery.value;
}
