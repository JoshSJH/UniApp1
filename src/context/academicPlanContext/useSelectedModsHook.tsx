import { useState } from 'react';
import { AcademicModule, areModsEqual } from '../../types/AcademicModule';
import { SemesterCode } from '../../types/AcademicSemester';


export interface SelectedModsHookType {
    mods: AcademicModule[];
    addMod: (mod: AcademicModule) => void;
    removeMod: (mod: AcademicModule) => void;
    removeRequiredByIds: (requirementIds: string[]) => void;
    setModSemester: (modId: string, semester: SemesterCode) => void;
}

export function useSelectedModsHook(): SelectedModsHookType {
    const [ mods, setMods ] = useState<AcademicModule[]>([]);

    const addMod = (modToAdd: AcademicModule) => {
        setMods(currMods => {
            const exists = currMods.some(m => areModsEqual(m, modToAdd));
            if (exists) {
                if (modToAdd.requiredByIds.length === 0) return currMods;
                return currMods.map(m =>
                    areModsEqual(m, modToAdd)
                        ? { ...m, requiredByIds: Array.from(new Set([...m.requiredByIds, ...modToAdd.requiredByIds])) }
                        : m
                );
            }
            return [...currMods, modToAdd];
        });
    }

    const removeMod = (modToRemove: AcademicModule) => {
        setMods(currMods => currMods.filter(mod => !areModsEqual(mod, modToRemove)));
    }

    const removeRequiredByIds = (requirementIds: string[]) => {
        const idSet = new Set(requirementIds);
        setMods(currMods =>
            currMods.map(mod => ({
                ...mod,
                requiredByIds: mod.requiredByIds.filter(id => !idSet.has(id)),
            }))
        );
    }

    const setModSemester = (modId: string, semester: SemesterCode) => {
        setMods(currMods =>
            currMods.map(mod => 
                mod.code === modId ? { ...mod, semester: semester} : mod
            )
        );
    }

    return { mods, addMod, removeMod, removeRequiredByIds, setModSemester };
}
