import { useState } from 'react';


export interface SelectedModsHookType {
    mods: string[];
    addMod: (mod: string) => void;
    removeMod: (mod: string) => void;
}

export function useSelectedModsHook(): SelectedModsHookType {
    const [ mods, setMods ] = useState<string[]>([]);

    const addMod = (modToAdd: string) => {
        setMods(currMods => [...currMods, modToAdd]);
    }

    const removeMod = (modToRemove: string) => {
        setMods(currMods => currMods.filter(mod => mod != modToRemove));
    }

    return { mods, addMod, removeMod };
}