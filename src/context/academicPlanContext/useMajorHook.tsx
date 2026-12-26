import { useState } from 'react';


export interface MajorHookType {
    majors: string[];
    addMajor: (major: string) => void;
    removeMajor: (major: string) => void;
}

export function useMajorHook(): MajorHookType {
    const [ majors, setMajors ] = useState<string[]>([]);

    const addMajor = (majorToAdd: string) => {
        setMajors(currMajors => [...currMajors, majorToAdd]);
    }

    const removeMajor = (majorToRemove: string) => {
        setMajors(currMajors => currMajors.filter(major => major != majorToRemove));
    }

    return { majors, addMajor, removeMajor };
}