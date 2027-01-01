export type GenericTableType = Record<string, unknown> & { [key: string]: unknown };

export type RelationshipsTypes =
    | "ManyToMany"
    | "OneToONe"
    | "OneToMany"
    | "topLevel";

export type WhereValues = {
    column: string;
    value: string | number | null;
};

export type ParseOptions = {
    select?: string[];
    limit?: number;
    offset?: number;
};

