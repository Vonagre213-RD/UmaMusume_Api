export type TTable<T> = {
    rows: T[];
    index: Map<string, string>;
    sqlTableName: string;
};
