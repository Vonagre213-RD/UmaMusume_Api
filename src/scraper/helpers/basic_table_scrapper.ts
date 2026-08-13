import type { Locator } from "playwright";
import type { BasicImageType } from "../../types/models/party_dash/party_dash.js";
import { stringToCamelCase } from "./string_to_camel_case.js";

export async function basicTableScrapper<T extends object>(tableElement: Locator, emptyHeaderReplacement: string, customHeaders?: string[], multiIcon?: boolean) {
	let headers = (await tableElement.locator("th").allTextContents()).map((header) => (header === "\n" ? emptyHeaderReplacement : stringToCamelCase(header.replaceAll("\n", ""), " ")));

	const tr_elements = tableElement.locator("tr");

	if (!customHeaders && headers.length === 0) {
		const tdCount = await tr_elements.first().locator("tr").count();

		for (let i = 0; i < tdCount; i++) {
			headers.push(`header_${i}`);
		}
	}

	if (customHeaders && customHeaders.length > 0) {
		headers = customHeaders;
	}

	const table: T[] = await tr_elements.evaluateAll(
		(tr_elements, [headers, multiIcon]) => {
			const table_data: T[] = [];

			for (const tr_element of tr_elements) {
				const data: {
					[key: string]: string | string[] | BasicImageType[] | BasicImageType;
				} = {};
				const td_elements = tr_element.querySelectorAll("td");

				td_elements.forEach((td_element, index) => {
					const imgElement = td_element.querySelector("img");
					if (imgElement) {
						if (multiIcon) {
							data[headers[index]!] = [];

							td_element.querySelectorAll("img").forEach((element) => {
								const imgParent = element.parentElement!;

								const image = getImage(imgParent);

								if (image) {
									(data[headers[index]!] as BasicImageType[]).push(image);
								}
							});
						} else {
							data[headers[index]!] = getImage(td_element) ?? "";
						}
					} else {
						data[headers[index]!] = td_element.innerText;
					}
				});

				table_data.push(data as T);
			}

			return table_data.filter((row) => Object.entries(row).length > 0);

			function getImage(element: HTMLElement, name?: string): BasicImageType | null {
				const imageUrl = element.querySelector("img")!.getAttribute("src");

				if (!imageUrl) {
					return null;
				}

				if (!name) {
					const name = imageUrl.match(/f=([^&]+)/)![1] ?? imageUrl.replace("/", "_");
					return {
						url: imageUrl!,
						name: name.replaceAll(".png", ""),
						path: `resources/party_dash/stories/${name}`
					};
				}

				return {
					url: imageUrl!,
					name: name.replaceAll(".png", ""),
					path: `resources/party_dash/stories/${name}.png`
				};
			}
		},
		[headers, multiIcon] as const
	);

	return table;
}
