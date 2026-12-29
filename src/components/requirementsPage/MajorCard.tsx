import { useState, useEffect } from 'react';
import { Card, CloseButton } from '@chakra-ui/react';

import { getMajorRequirements } from '../../api/getMajors';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { RequirementGroupAccordion } from './RequirementGroupAccordion';
import { AcademicMajor } from '../../types/AcademicMajor';
import { MajorSpecialisationsConfig, RequirementGroup } from '../../types/AcademicRequirement';
import { getCompulsoryMods } from '../../util/getCompulsoryMods';

export function MajorCard({ major }: { major: AcademicMajor }) {
    const { majorHook, selectedModsHook } = useAcademicPlanContext();
    const [ majorRequirements, setMajorRequirements ] = useState<RequirementGroup[]>([]);
    const [ majorSpecialisations, setMajorSpecialisations ] = useState<MajorSpecialisationsConfig>();

    useEffect(() => {
        async function fetchMajorRequirements() {
            try {
                const data = await getMajorRequirements(major.code);
                setMajorRequirements(data.requirements);
                if (data.specialisations) {
                    setMajorSpecialisations(data.specialisations);
                }
                getCompulsoryMods(data.requirements).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to catch requirements for " + major.name + ": ", err);
            }
        }
        fetchMajorRequirements();
    }, [major.code]);

    const handleRemoveMajor = () => {
        const prevRequiredModIds = majorRequirements.flatMap(group =>
            group.subgroups.map(subgroup => subgroup.id)
        );
        selectedModsHook.removeRequiredByIds(prevRequiredModIds);
        majorHook.removeMajor(major);
    }

    return (
        <div className="majorCard">
            <Card.Root m={1}>
                <CloseButton
                    position="absolute"
                    top="2"
                    insetEnd="2"
                    size="sm"
                    onClick={handleRemoveMajor}
                />
                <Card.Header>
                    <Card.Title>{major.name}</Card.Title>
                </Card.Header>
                <Card.Body>
                    { 
                        majorSpecialisations 
                            ? <RequirementGroupAccordion 
                                requirements={majorRequirements} 
                                specialisations={majorSpecialisations}
                                specialisationHook={{
                                    selectedSpecs: majorHook.getSpecsFromMajor(major),
                                    addSpec: (specId) => majorHook.addSpecToMajor(major, specId),
                                    removeSpec: (specId) => majorHook.removeSpecFromMajor(major, specId)
                                }}
                            />
                            : <RequirementGroupAccordion requirements={majorRequirements}/>
                    }
                </Card.Body>
            </Card.Root>
        </div>
    )
}