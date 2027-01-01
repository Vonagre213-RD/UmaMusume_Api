import express from "express";
import chalk from "chalk";
import sqlite from "node:sqlite";
import asynchandler from "./middleware/asynchandler.js";
import { charactersRoutes } from "./routes/characters.js";
import { partyDashRoutes } from "./routes/partyDash.js";
import { traineesRoutes } from "./routes/trainees.js";
import { supportsRoutes } from "./routes/supports.js";
import { skillsRoutes } from "./routes/skills.js";
import { racesRoutes } from "./routes/races.js";
import { scenariosRoutes } from "./routes/scenarios.js";
import { itemsRoutes } from "./routes/items.js";
import { epithetsRoutes } from "./routes/epithets.js";
import { searchRoutes } from "./routes/search.js";
import { horsesRoutes } from "./routes/horses.js";
import { imagesRoutes } from "./routes/images.js";
import { PATHS } from "../variables/globals.js";
import { CONFIGURATION_DATA } from "../variables/configuration_data.js";
import { indexBasicImages } from "../databaseParsing/helpers/basicImagesIndex.js";
import { indexIncomingFields } from "../databaseParsing/helpers/incomingFieldsData.js";

export default function server() {
    const database = new sqlite.DatabaseSync(`${PATHS.databasePaths.database}/database.sqlite`);
    indexBasicImages(database);
    indexIncomingFields(database);
    const app = express();
    const PORT = CONFIGURATION_DATA.customSectionsConfig.serverPort;

    app.use(express.json());
    app.use("/resources", express.static("./resources"))

    app.get(
        "/",
        asynchandler((_req, res) => {
            res.status(200).send("Hi");
        })
    );

    app.use("/", charactersRoutes(database));
    app.use("/", partyDashRoutes(database));
    app.use("/", traineesRoutes(database));
    app.use("/", supportsRoutes(database));
    app.use("/", skillsRoutes(database));
    app.use("/", racesRoutes(database));
    app.use("/", scenariosRoutes(database));
    app.use("/", itemsRoutes(database));
    app.use("/", epithetsRoutes(database));
    app.use("/", searchRoutes(database));
    app.use("/", horsesRoutes(database));
    app.use("/", imagesRoutes(database));

    app.listen(PORT, () => {
        console.log(chalk.green.bold(`[Server] Running on http://localhost:${PORT}`));
    });
}
