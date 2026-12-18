import { useState, useEffect } from "react";
import { getMods, type Mod } from "../services/api.ts";

type ModListProps = {
  major: string;
};

export default function ModList({ major }: ModListProps) {
  const [mods, setMods] = useState<Mod[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMods = async () => {
      try {
        const data = await getMods(major);
        setMods(data);
      } catch (error) {
        console.error("Error fetching mods:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMods();
  }, [major]);

  if (loading) {
    return <div>Loading mods...</div>;
  }

  return (
    <ul>
        {mods.map((mod) => (
          <li key={mod.id}>
            <strong>{mod.code}</strong> - {mod.name} ({mod.credits} credits)
          </li>
        ))}
    </ul>
  );
}