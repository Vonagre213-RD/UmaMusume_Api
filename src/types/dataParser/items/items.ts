// one to one (TItemName)
export type TItem = {
    id: string;
    iconImageId: string;
    description: string;
    cap: number;
};

// one to one (TItem)
export type TItemName = {
    id: string;
    itemTableId: string;
    en: string;
    jp: string;
};

// many to one (TItem)
export type TItemUse = {
    id: string;
    itemTableId: string;
    use: string;
};

// many to one (TItem)
export type TItemHowToGet = {
    id: string;
    itemTableId: string;
    method: string;
};
