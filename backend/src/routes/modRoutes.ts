import { Router } from "express";
import { randomUUID } from "crypto"; // random number generator
import { foundation_mods, type Mod } from "../database/mods-placeholder.ts"; // import the mods data
// import app from "../app.js";
import { readFileSync } from "node:fs";
import path from "node:path";
import { pool } from "../database/pool.js";

// const mods: Mod[] = foundation_mods;

// const app = Router();

// // get mods
// app.get("/", (req, res) => {
//     res.send(mods);
// });

// // get mod by major
// const validMajors = ["cs", "bza", "bais", "ai", "is"] as const;
// type Major = (typeof validMajors)[number];
// app.get("/major/:major", (req, res) => {
//     const majorParam = req.params.major;

//   if (!validMajors.includes(majorParam as Major)) {
//     res.status(400).json({ error: "Invalid major" });
//     return;
//   }

//   const major = majorParam as Major;

//   const filteredMods = mods.filter(
//     (mod) => mod.foundation.get(major) === true
//   );

//   res.json(filteredMods);
// });

// // get mod by id
// app.get("/:id", (req, res) => {
//     const mod = mods.find((m) => m.id === req.params.id);
//     if (!mod) {
//         res.status(404).send("Mod not found");
//         return;
//     }
//     res.send(mod);
// });

// // get mod by code
// app.get("/:code", (req, res) => {
//     const mod = mods.find((mod) => mod.code === req.params.code);
//     if (!mod) {
//         res.status(404).send("Mod not found");
//         return;
//     }
//     res.send(mod);
// });

// // add a new mod
// app.post("/", (req, res) => {
//     const { code, name, credits } = req.body;
//     const newMod = { code, name, id: randomUUID(), credits, foundation: new Map() };
//     mods.push(newMod);
//     res.status(201).send(newMod);
// });

// app.get("/", (req, res) => {
//   res.json(mods);
// });

// export default app;

const getModsQuery = readFileSync(
  path.resolve(process.cwd(), "src/database/queries/get_foundation_mods.sql"),
  "utf8"
);

const app = Router();

app.get("/major/:major/foundation", async (req, res, next) => {
  try {
    const major = req.params.major.toLowerCase();

    const result = await pool.query(getModsQuery, [major]);

    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

export default app;