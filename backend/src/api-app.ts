import express, { type Request, type Response } from "express";
import cors from "cors";
import modRoutes from "./routes/modRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "API is running" });
});

app.post('/', (req: Request, res: Response) => {
  res.send('Post Req');
});

app.use("/api/mods", modRoutes);

export default app;