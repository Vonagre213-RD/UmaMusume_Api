export function stringToPascalCase(text: string, separator: string): string {
	const splittedText = text.split(separator);

	return splittedText
		.map((t, _index) => {
			return t.charAt(0).toUpperCase() + t.slice(1);
		})
		.join("");
}
