import { useState } from 'react';
import { AcademicSecondMajor, areSecondMajorsEqual } from '../../types/AcademicSecondMajor';

export interface SecondMajorHookType {
    secondMajors: AcademicSecondMajor[];
    addSecondMajor: (secondMajor: AcademicSecondMajor) => void;
    removeSecondMajor: (secondMajor: AcademicSecondMajor) => void;
}

export function useSecondMajorHook(): SecondMajorHookType {
    const [ secondMajors, setSecondMajors ] = useState<AcademicSecondMajor[]>([]);

    const addSecondMajor = (secondMajorToAdd: AcademicSecondMajor) => {
        setSecondMajors(curr => [...curr, secondMajorToAdd]);
    };

    const removeSecondMajor = (secondMajorToRemove: AcademicSecondMajor) => {
        setSecondMajors(curr =>
            curr.filter(secondMajor => !areSecondMajorsEqual(secondMajor, secondMajorToRemove))
        );
    };

    return { secondMajors, addSecondMajor, removeSecondMajor };
}
