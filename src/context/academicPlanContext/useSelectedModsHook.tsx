import { useState } from 'react';
import { AcademicModule, areModsEqual } from '../../types/AcademicModule';


export interface SelectedModsHookType {
    mods: AcademicModule[];
    addMod: (mod: AcademicModule) => void;
    removeMod: (mod: AcademicModule) => void;
}

export function useSelectedModsHook(): SelectedModsHookType {
    const [ mods, setMods ] = useState<AcademicModule[]>([]);

    const addMod = (modToAdd: AcademicModule) => {
        setMods(currMods =>
            currMods.some(m => areModsEqual(m, modToAdd) && m.requirementId === modToAdd.requirementId)
                ? currMods
                : [...currMods, modToAdd]
        );
    }

    const removeMod = (modToRemove: AcademicModule) => {
        setMods(currMods => currMods.filter(mod => !areModsEqual(mod, modToRemove)));
    }

    return { mods, addMod, removeMod };
}
