import { db } from "./src/prisma/db.js";

// Example usage of the database connection

async function main() {
  const created = await db.orm.public.Mods.create({
    code: "CS1231S",
    name: "Discrete Structures",
    credits: 4,
  });
  console.log("Created:", created);

  const mods = await db.orm.public.Mods.all();
  console.log("All mods:", mods);

  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});