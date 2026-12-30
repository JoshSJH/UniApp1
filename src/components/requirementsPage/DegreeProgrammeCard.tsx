import { useState, useEffect } from 'react';
import { Card, CloseButton } from '@chakra-ui/react';

import { getDegreeProgrammeRequirements } from '../../api/getDegreeProgrammes';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { RequirementGroupAccordion } from './RequirementGroupAccordion';
import { DegreeProgramme } from '../../types/DegreeProgramme';
import { MajorSpecialisationsConfig, RequirementGroup } from '../../types/AcademicRequirement';
import { getCompulsoryMods } from '../../util/getCompulsoryMods';

export function DegreeProgrammeCard({ degreeProgramme }: { degreeProgramme: DegreeProgramme }) {
    const { degreeProgrammeHook, selectedModsHook } = useAcademicPlanContext();
    const [ programmeRequirements, setProgrammeRequirements ] = useState<RequirementGroup[]>([]);
    const [ programmeSpecialisations, setProgrammeSpecialisations ] = useState<MajorSpecialisationsConfig>();

    useEffect(() => {
        async function fetchRequirements() {
            try {
                const data = await getDegreeProgrammeRequirements(degreeProgramme.code);
                setProgrammeRequirements(data.requirements);
                if (data.specialisations) {
                    setProgrammeSpecialisations(data.specialisations);
                }
                getCompulsoryMods(data.requirements).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to fetch requirements for " + degreeProgramme.name + ": ", err);
            }
        }
        fetchRequirements();
    }, [degreeProgramme.code]);

    const handleRemoveDegreeProgramme = () => {
        const prevRequiredModIds = programmeRequirements.flatMap(group =>
            group.subgroups.map(subgroup => subgroup.id)
        );
        selectedModsHook.removeRequiredByIds(prevRequiredModIds);
        degreeProgrammeHook.removeDegreeProgramme(degreeProgramme);
    };

    return (
        <div className="degreeProgrammeCard">
            <Card.Root m={1}>
                <CloseButton
                    position="absolute"
                    top="2"
                    insetEnd="2"
                    size="sm"
                    onClick={handleRemoveDegreeProgramme}
                />
                <Card.Header>
                    <Card.Title>{degreeProgramme.name}</Card.Title>
                </Card.Header>
                <Card.Body>
                    {
                        programmeSpecialisations
                            ? <RequirementGroupAccordion
                                requirements={programmeRequirements}
                                specialisations={programmeSpecialisations}
                                specialisationHook={{
                                    selectedSpecs: degreeProgrammeHook.getSpecsFromDegreeProgramme(degreeProgramme),
                                    addSpec: (specId) => degreeProgrammeHook.addSpecToDegreeProgramme(degreeProgramme, specId),
                                    removeSpec: (specId) => degreeProgrammeHook.removeSpecFromDegreeProgramme(degreeProgramme, specId),
                                }}
                            />
                            : <RequirementGroupAccordion requirements={programmeRequirements} />
                    }
                </Card.Body>
            </Card.Root>
        </div>
    );
}
