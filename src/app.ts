import express from "express";
import type { Express, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import env from "./config/env.js";
import router from "./module/index.js";
import swaggerSpec from "./config/swagger.js";

export default function createApp(): Express {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get(["/docs.json", "/openapi.json", "/api-docs.json"], (_req: Request, res: Response) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });

  app.use(
    ["/docs", "/api-docs"],
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customSiteTitle: "Practice API Docs",
    })
  );

  app.use(`/api/${env.API_VERSION}`, router);

  return app;
}