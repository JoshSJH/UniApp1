import { useState } from 'react';

import { DegreeProgramme, areDegreeProgrammesEqual } from '../../types/DegreeProgramme';

export interface DegreeProgrammeHookType {
    degreeProgrammes: DegreeProgramme[];
    addDegreeProgramme: (programme: DegreeProgramme) => void;
    removeDegreeProgramme: (programme: DegreeProgramme) => void;
    getSpecsFromDegreeProgramme: (programme: DegreeProgramme) => string[];
    addSpecToDegreeProgramme: (programme: DegreeProgramme, specId: string) => void;
    removeSpecFromDegreeProgramme: (programme: DegreeProgramme, specId: string) => void;
}

export function useDegreeProgrammeHook(): DegreeProgrammeHookType {
    const [ degreeProgrammes, setDegreeProgrammes ] = useState<DegreeProgramme[]>([]);

    const addDegreeProgramme = (programmeToAdd: DegreeProgramme) => {
        setDegreeProgrammes(curr => [...curr, programmeToAdd]);
    };

    const removeDegreeProgramme = (programmeToRemove: DegreeProgramme) => {
        setDegreeProgrammes(curr =>
            curr.filter(programme => !areDegreeProgrammesEqual(programme, programmeToRemove))
        );
    };

    const getSpecsFromDegreeProgramme = (targetProgramme: DegreeProgramme) =>
        degreeProgrammes.find(programme => areDegreeProgrammesEqual(programme, targetProgramme))?.specIds || [];

    const addSpecToDegreeProgramme = (targetProgramme: DegreeProgramme, specToAdd: string) => {
        setDegreeProgrammes(curr =>
            curr.map(programme =>
                areDegreeProgrammesEqual(programme, targetProgramme)
                    ? { ...programme, specIds: [...programme.specIds, specToAdd] }
                    : programme
            )
        );
    };

    const removeSpecFromDegreeProgramme = (targetProgramme: DegreeProgramme, specToRemove: string) => {
        setDegreeProgrammes(curr =>
            curr.map(programme =>
                areDegreeProgrammesEqual(programme, targetProgramme)
                    ? { ...programme, specIds: programme.specIds.filter(spec => spec !== specToRemove) }
                    : programme
            )
        );
    };

    return {
        degreeProgrammes,
        addDegreeProgramme,
        removeDegreeProgramme,
        getSpecsFromDegreeProgramme,
        addSpecToDegreeProgramme,
        removeSpecFromDegreeProgramme,
    };
}
