import { useState } from 'react';
import { AcademicMinor, areMinorsEqual } from '../../types/AcademicMinor';

export interface MinorHookType {
    minors: AcademicMinor[];
    addMinor: (minor: AcademicMinor) => void;
    removeMinor: (minor: AcademicMinor) => void;
}

export function useMinorHook(): MinorHookType {
    const [ minors, setMinors ] = useState<AcademicMinor[]>([]);

    const addMinor = (minorToAdd: AcademicMinor) => {
        setMinors(currMajors => [...currMajors, minorToAdd]);
    }

    const removeMinor = (minorToRemove: AcademicMinor) => {
        setMinors(currMinors => currMinors.filter(minor => !areMinorsEqual(minor, minorToRemove)));
    }

    return { minors, addMinor, removeMinor };
}