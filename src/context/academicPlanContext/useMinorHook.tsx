import { useState } from 'react';

export interface MinorHookType {
    minors: string[];
    addMinor: (minor: string) => void;
    removeMinor: (minor: string) => void;
}

export function useMinorHook(): MinorHookType {
    const [ minors, setMinors ] = useState<string[]>([]);

    const addMinor = (minorToAdd: string) => {
        setMinors(currMajors => [...currMajors, minorToAdd]);
    }

    const removeMinor = (minorToRemove: string) => {
        setMinors(currMinors => currMinors.filter(minor => minor != minorToRemove));
    }

    return { minors, addMinor, removeMinor };
}