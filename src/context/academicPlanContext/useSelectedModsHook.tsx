import { useState } from 'react';
import { AcademicModule, areModsEqual } from '../../types/AcademicModule';
import { SemesterCode } from '../../types/AcademicSemester';


export interface SelectedModsHookType {
    mods: AcademicModule[];
    addMod: (mod: AcademicModule) => void;
    removeMod: (mod: AcademicModule) => void;
    setModsRequirementStatus: (requirementIds: string[], isRequired: boolean) => void;
    setModSemester: (modId: string, semester: SemesterCode) => void;
}

export function useSelectedModsHook(): SelectedModsHookType {
    const [ mods, setMods ] = useState<AcademicModule[]>([]);

    const addMod = (modToAdd: AcademicModule) => {
        setMods(currMods => {
            const exists = currMods.some(
                m => areModsEqual(m, modToAdd) && m.requirementId === modToAdd.requirementId
            );
            if (exists) {
                return modToAdd.isRequired
                    ? currMods.map(m =>
                        areModsEqual(m, modToAdd) && m.requirementId === modToAdd.requirementId
                            ? { ...m, isRequired: true }
                            : m
                    )
                    : currMods;
            }
            return [...currMods, modToAdd];
        });
    }

    const removeMod = (modToRemove: AcademicModule) => {
        setMods(currMods => currMods.filter(mod => !areModsEqual(mod, modToRemove)));
    }

    const setModsRequirementStatus = (requirementIds: string[], isRequired: boolean) => {
        setMods(currMods =>
            currMods.map(mod =>
                requirementIds.includes(mod.requirementId) ? { ...mod, isRequired } : mod
            )
        );
    }

    const setModSemester = (modId: string, semester: SemesterCode) => {
        setMods(currMods =>
            currMods.map(mod => 
                mod.code === modId ? { ...mod, semester: semester} : mod
            )
        );
    }

    return { mods, addMod, removeMod, setModsRequirementStatus, setModSemester };
}
