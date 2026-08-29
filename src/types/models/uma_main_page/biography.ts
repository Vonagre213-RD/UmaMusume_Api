export type Biography_Entry = {
    quote: string | null;
    background: string[] | null;
    wikitable: Wikitable_Entry[] | null;
    introduction: Introduction_Entry | null;
};

export type Introduction_Entry = {
    franchise: string;
    description: string[];
};

export type Wikitable_Entry = {
    trait: string;
    description: string[];
};
