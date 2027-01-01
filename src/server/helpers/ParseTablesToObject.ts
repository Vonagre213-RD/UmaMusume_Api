import type { DatabaseSync } from "node:sqlite";
import type { ForeignKeyListRow } from "../../types/database/foreignKeyList.js";
import type { TableInfoRow } from "../../types/database/tableInfo.js";
import type { GenericTableType, ParseOptions, RelationshipsTypes, WhereValues } from "../../types/database/parseTableToObject.js";
import { toSqlValue } from "../../databaseParsing/helpers/toSqlValue.js";
import { parseFromSql } from "../../databaseParsing/helpers/parseFromSql.js";
import { incomingFieldsData, oneToOneTables } from "../../databaseParsing/helpers/incomingFieldsData.js";
import { basicImagesIndex } from "../../databaseParsing/helpers/basicImagesIndex.js";
import { getIncomingFieldKey } from "./getIncomingFieldKey.js";

const visited = new Set<string>()

export default function parseTableToObject(
    database: DatabaseSync,
    tableName: string,
    relationship: RelationshipsTypes,
    where?: WhereValues,
    options?: ParseOptions,
    isRecursive = false
) {


    const pragmaQuery = `pragma foreign_key_list(${tableName})`
    const getTableFieldsQuery = `pragma table_info(${tableName})`

    const foreingKeyList = database.prepare(pragmaQuery).all() as ForeignKeyListRow[]
    const tableRowData = database.prepare(getTableFieldsQuery).all() as TableInfoRow[]

    const relationalFieldsNames = foreingKeyList.flatMap(table => table.from)
    const baseFields = tableRowData.filter(field => !relationalFieldsNames.includes(field.name)).flatMap(n => n.name)


    const parsedObjects: GenericTableType[] = []
    let parsedObject: GenericTableType | null = null

    let rows = null
    const params: (string | number | null)[] = [];
    let query = `select * from ${tableName}`;

    if (where) {
        if (where.value === null) {
            query += ` where ${where.column} is null`;
        } else {
            query += ` where ${where.column} = ?`;
            params.push(where.value);
        }
    }

    if (!isRecursive && relationship !== "OneToONe" && options?.limit !== undefined) {
        query += ` limit ? offset ?`;
        params.push(options.limit, options.offset ?? 0);
    }

    rows = database.prepare(query).all(...params);


    for (const row of rows) {
        if (visited.has(`${tableName}:${row.id}`)) {
            continue
        }
        else {
            visited.add(`${tableName}:${row.id}`)
        }
        const selectSet = !isRecursive && options?.select ? new Set(options.select) : null;
        const mapFields: GenericTableType = Object.fromEntries(
            Object.entries(row)
                .filter(([key]) => !relationalFieldsNames.includes(key) && (!selectSet || selectSet.has(key)))
                .map(([key, value]) => [key, parseFromSql(value)])
        )

        const incomingFields = incomingFieldsData.get(tableName)
        if(incomingFields){
            for(const fieldData of incomingFields){
                const key = getIncomingFieldKey(tableName, fieldData.incomingTableName);
                if (selectSet && !selectSet.has(key)) {
                    continue;
                }
                if(isRecursive && relationship === "OneToONe" && fieldData.incomingTableName !== "skill_trigger_group_effects"){
                    const pragmaFieldTableData = database.prepare(`pragma foreign_key_list(${fieldData.incomingTableName})`).all() as ForeignKeyListRow[];
                    if(pragmaFieldTableData.filter(fk => fk.table !== "basic_images").length >= 2){
                        continue
                    }
                }
                const manyRelationshipData = parseTableToObject(database, fieldData.incomingTableName, "ManyToMany", {column: fieldData.from, value: toSqlValue(row.id)}, undefined, true)

                mapFields[key] = oneToOneTables.has(fieldData.incomingTableName)
                    ? ((manyRelationshipData as GenericTableType[])[0] ?? null)
                    : manyRelationshipData;
            }

        }
        for (const foreignkeysField of foreingKeyList) {

            if(!row[foreignkeysField.from]||visited.has(`${foreignkeysField.table}:${row[foreignkeysField.from]}`)){
                continue
            }

            const regex = /Id$/;
            const propName = foreignkeysField.from.replace(regex, "");
            if (selectSet && !selectSet.has(propName)) {
                continue;
            }

            if (foreignkeysField.table === "basic_images") {
                mapFields[propName] = basicImagesIndex.get(String(row[foreignkeysField.from])) ?? null;
                continue;
            }

            const data = parseTableToObject(database, foreignkeysField.table, "OneToONe",{column: foreignkeysField.to, value: toSqlValue(row[foreignkeysField.from])}, undefined, true)
          
            mapFields[propName] = data
        }

        if (relationship !== "OneToONe") {
            parsedObjects.push(mapFields)
        }
        
        parsedObject = mapFields

        visited.delete(`${tableName}:${row.id}`)
    }


    if (relationship === "OneToONe") {
        return parsedObject
    }
    else {
        return parsedObjects
    }
}

