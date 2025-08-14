// api/index.ts
import express from "express";
import { registerRoutes } from "../server/routes";

const app = express();
app.use(express.json());

await registerRoutes(app);

export default app; // no app.listen()
