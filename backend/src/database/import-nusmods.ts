import { readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "./pool.js";

async function createTables() {
    const schemaPath = path.resolve(process.cwd(), "src/database/queries/table_initialization.sql");
    const schemaSQL = await readFile(schemaPath, 'utf8');

    await pool.query(schemaSQL);
}

type SemesterData = {
  semester: number;
  examDate?: string;
  examDuration?: number;
};

type ModuleInfo = {
  moduleCode: string;
  title: string;
  description: string;
  moduleCredit: string;
  department: string;
  faculty: string;
  workload: number[] | string;
  prerequisite?: string;
  preclusion?: string;
  corequisite?: string;
  semesterData: SemesterData[];
};

async function insertNUSMods() {
    const acadYear = '2026-2027';
    const response = await fetch(`https://api.nusmods.com/v2/${acadYear}/moduleInfo.json`);

    if (!response.ok) {
        throw new Error(`NUSMods request failed: ${response.status}`);
    }

    const modules = await response.json() as ModuleInfo[];

    for (const mod of modules) {
        await pool.query(
            `
            INSERT INTO mods (code, name, credits)
            VALUES ($1, $2, $3)
            ON CONFLICT (code)
            DO UPDATE SET
                name = EXCLUDED.name,
                credits = EXCLUDED.credits
            `,
            [
                mod.moduleCode,
                mod.title,
                Number(mod.moduleCredit),
            ]
        )
    }
};

// populate other tables

async function fillEntities() {
    const schemaPath = path.resolve(process.cwd(), "src/database/queries/populate_entities.sql");
    const schemaSQL = await readFile(schemaPath, 'utf8');

    await pool.query(schemaSQL);
}

async function fillRelations() {
    const schemaPath = path.resolve(process.cwd(), "src/database/queries/populate_requirements.sql");
    const schemaSQL = await readFile(schemaPath, 'utf8');

    await pool.query(schemaSQL);
}

async function fillModRelations() {
    const schemaPath = path.resolve(process.cwd(), "src/database/queries/populate_mods.sql");
    const schemaSQL = await readFile(schemaPath, 'utf8');

    await pool.query(schemaSQL);
}

async function main() {
  try {
    await createTables();
    await insertNUSMods();
    await fillEntities();
    await fillRelations();
    await fillModRelations();
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();