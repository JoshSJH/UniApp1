export type Mod = { code: string; name: string; id: string; credits: number };

export async function getMods(major: string) {
  const response = await fetch(`http://localhost:5000/api/mods/major/${major}`);

  if (!response.ok) {
    throw new Error("Failed to fetch mods");
  }

  return response.json();
}