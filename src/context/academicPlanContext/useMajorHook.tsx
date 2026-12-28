import { useState } from 'react';

import { AcademicMajor, areMajorsEqual } from '../../types/AcademicMajor';


export interface MajorHookType {
    majors: AcademicMajor[];
    addMajor: (major: AcademicMajor) => void;
    removeMajor: (major: AcademicMajor) => void;
    getSpecsFromMajor: (major: AcademicMajor) => string[];
    addSpecToMajor: (major: AcademicMajor, specId: string) => void;
    removeSpecFromMajor: (major: AcademicMajor, specId: string) => void;
}

export function useMajorHook(): MajorHookType {
    const [ majors, setMajors ] = useState<AcademicMajor[]>([]);

    const addMajor = (majorToAdd: AcademicMajor) => {
        setMajors(currMajors => [...currMajors, majorToAdd]);
    }

    const removeMajor = (majorToRemove: AcademicMajor) => {
        setMajors(currMajors => currMajors.filter(major => !areMajorsEqual(major, majorToRemove)));
    }

    const getSpecsFromMajor = (targetMajor: AcademicMajor) => majors.find(major => areMajorsEqual(major, targetMajor))?.specIds || [];

    const addSpecToMajor = (targetMajor: AcademicMajor, specToAdd: string) => {
        setMajors(
            currMajors => currMajors.map(
                major => areMajorsEqual(major, targetMajor) 
                    ? { ...major, specIds: [...major.specIds, specToAdd]}
                    : major
            )
        )
    }

    const removeSpecFromMajor = (targetMajor: AcademicMajor, specToRemove: string) => {
        setMajors(
            currMajors => currMajors.map(
                major => areMajorsEqual(major, targetMajor)
                    ? { ...major, specIds: major.specIds.filter(spec => spec !== specToRemove) }
                    : major
            )
        )
    }

    return { majors, addMajor, removeMajor, getSpecsFromMajor, addSpecToMajor, removeSpecFromMajor };
}