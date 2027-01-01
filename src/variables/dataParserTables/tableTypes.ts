export type TTable<T> = {
    rows: T[];
    index: Map<string, string>;
    sqlTableName: string;
    order: number;
};

export type TTablesContainer = {
    sectionName: string;
    tables: {
        [key: string]: TTable<object>;
    };
};

