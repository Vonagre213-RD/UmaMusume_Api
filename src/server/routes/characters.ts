import type { Express } from "express";
import type { DatabaseSync } from "node:sqlite";
import { error } from "../../types/result.js";

export type JoinQueryData = {
    fields: string[];
    tables: string[];
    leftRelationalFields: string[];
    rightRelationalFields: string[];
};

export type PragmaTableInfo = {
    cid: number;
    name: string;
    type: string;
    notnull: number;
    dflt_value: unknown;
    pk: number;
};
export function charactersRoutes(database: DatabaseSync, app: Express) {
    const router = app.router;

    router.get("/tables/characters", (_req, res) => {
        try {
            //            const { section, limit } = req.body;

            const charactersTableFields = excludeFields(database, "characters", ["id", "mainPageId"]);
            const mainPageFields = excludeFields(database, "main_pages", ["id"]);

            const characterQueryData: JoinQueryData = {
                fields: [...charactersTableFields, ...mainPageFields],
                tables: ["characters", "main_pages"],
                leftRelationalFields: ["mainPageId"],
                rightRelationalFields: ["id"]
            };

            const _data = joinTables(database, characterQueryData);
        } catch (err) {
            return res.status(401).json(error(err));
        }
    });

    return router;
}

//put the relationalFields in order with their respective tables, index 0 it's reserved for main tabl data
function joinTables(database: DatabaseSync, joinQueryData: JoinQueryData) {
    const queryTables = [];

    const selectSection = `SELECT ${joinQueryData.fields.join(",")} FROM ${joinQueryData.tables[0]}`;
    for (const [index, table] of [...joinQueryData.tables].slice(1).entries()) {
        const section = `INNER JOIN ${table} ON ${joinQueryData.tables[0]}.${joinQueryData.leftRelationalFields} = ${table}.${joinQueryData.rightRelationalFields[index]}`;

        queryTables.push(section);
    }

    const query = `${selectSection} ${queryTables.join(" ")}`;

    const data = database.prepare(query).all();

    if (data.length === 1) {
        return data[0];
    }
    return data;
}

function excludeFields(database: DatabaseSync, table: string, excludeFields: string[]) {
    const fields: PragmaTableInfo[] = database.prepare(`PRAGMA table_info(${table})`).all() as PragmaTableInfo[];

    return fields.filter((field) => !excludeFields.includes(field.name)).map((field) => `${table}.${field.name}`);
}

function _recursiveDataJoiner(database: DatabaseSync, joinQueryData: JoinQueryData) {
    const _data = [];

    const tableData = joinTables(database, joinQueryData);

    console.log(tableData)
}
