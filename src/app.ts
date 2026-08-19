import express from "express"
import type { Express } from "express";
import env from "./config/env.js";
import router from "./module/index.js";

export default function createApp(): Express {
    const app = express();

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use(`/api/${env.API_VERSION}`, router);

    return app;
}