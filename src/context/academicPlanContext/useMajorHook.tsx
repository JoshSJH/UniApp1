import { useState } from 'react';

import { AcademicMajor, areMajorsEqual } from '../../types/AcademicMajor';


export interface MajorHookType {
    majors: AcademicMajor[];
    addMajor: (major: AcademicMajor) => void;
    removeMajor: (major: AcademicMajor) => void;
}

export function useMajorHook(): MajorHookType {
    const [ majors, setMajors ] = useState<AcademicMajor[]>([]);

    const addMajor = (majorToAdd: AcademicMajor) => {
        setMajors(currMajors => [...currMajors, majorToAdd]);
    }

    const removeMajor = (majorToRemove: AcademicMajor) => {
        setMajors(currMajors => currMajors.filter(major => !areMajorsEqual(major, majorToRemove)));
    }

    return { majors, addMajor, removeMajor };
}