export {};

declare global {
    interface Window {
        getDomImage(element: HTMLElement, baseUrl: string, customName?: string, customPath?: string): (BasicImageType & { href: string | null }) | null;
    }
}
