import type { Locator } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/shared_types.js";
import { BASE_URL } from "../../variables/globals.js";

export type keyValueRow = {
	key: string;
	value: BasicImageType | (BasicImageType & { text?: string }) | string;
};

export async function basicTableKeyValueScrapper(tableElement: Locator) {
	const trElements = tableElement.locator("tr");

	const table = await trElements.evaluateAll((elements, baseUrl: string) => {
		function getImage(element: HTMLElement, name?: string): BasicImageType | null {
			const imageUrl = element.querySelector("img")!.getAttribute("src");

			if (!imageUrl) {
				return null;
			}

			if (!name) {
				const name = imageUrl.match(/f=([^&]+)/)![1] ?? imageUrl.replace("/", "_");

				return {
					url: `${baseUrl}/${imageUrl}`,
					name: name.replaceAll(".png", ""),
					path: `resources/party_dash/stories/${name}`
				};
			}

			return {
				url: `${baseUrl}/${imageUrl}`,
				name: name.replaceAll(".png", ""),
				path: `resources/party_dash/stories/${name}.png`
			};
		}

		const data: keyValueRow[] = elements.map((element) => {
			const tdElement = element.querySelector("td");
			const thElement = element.querySelector("th");

			let tdImage: BasicImageType | string = "";

			const row: keyValueRow = {
				key: (thElement as HTMLElement).innerText,
				value: (tdElement as HTMLElement).innerText
			};

			const imgElement = tdElement!.querySelector("img");

			if (imgElement) {
				tdImage = getImage(tdElement as HTMLElement) ?? "";
				row.value = tdImage;
				const text = tdElement!.innerText.trim();

				if (text !== "") {
					(row.value as BasicImageType & { text?: string }).text = text;
				}
			}

			return row;
		});

		return data;
	}, BASE_URL);

	return table;
}
