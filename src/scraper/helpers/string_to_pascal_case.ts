export function stringToPascalCase(text: string, separator: string) {
    const splittedText = text.split(separator);

    return splittedText.map((t, index) => {
        return t.charAt(0).toUpperCase() + t.slice(1)
    }).join("");
}
