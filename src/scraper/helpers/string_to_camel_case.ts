export function stringToCamelCase(text: string, separator: string) {
    const splittedText = text.split(separator);

    return splittedText.map((t, index) => {
        if (index == 0) {
            return t.charAt(0).toLowerCase() + t.slice(1);
        }

        return t.charAt(0).toUpperCase() + t.slice(1)
    }).join("");
}
