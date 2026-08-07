import type { Page } from "playwright";
import scrapeUmaGallery from "./scrape_uma_gallery.js";
import { isOk } from "../../types/result.js";
import type { GallerySection } from "../../types/models/uma_gallery_/gallery.js";


export async function scrapeGalleryPage(page:Page): Promise<GallerySection[] |null>{

    const gallery = await scrapeUmaGallery(page)

    if(!isOk(gallery)){
        return null
    }

    return gallery.value

}