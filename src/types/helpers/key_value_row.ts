import type { BasicImageType } from "../models/party_dash/shared_types.js";

export type keyValueRow = {
	key: string;
	value: BasicImageType | (BasicImageType & { text?: string }) | string;
};
