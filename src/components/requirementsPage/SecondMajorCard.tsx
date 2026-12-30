import { useState, useEffect } from 'react';
import { Card, CloseButton } from '@chakra-ui/react';

import { getSecondMajorRequirements } from '../../api/getSecondMajors';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { RequirementGroupAccordion } from './RequirementGroupAccordion';
import { AcademicSecondMajor } from '../../types/AcademicSecondMajor';
import { RequirementGroup } from '../../types/AcademicRequirement';
import { getCompulsoryMods } from '../../util/getCompulsoryMods';

export function SecondMajorCard({ secondMajor }: { secondMajor: AcademicSecondMajor }) {
    const { secondMajorHook, selectedModsHook } = useAcademicPlanContext();
    const [ secondMajorRequirements, setSecondMajorRequirements ] = useState<RequirementGroup[]>([]);

    useEffect(() => {
        async function fetchRequirements() {
            try {
                const data = await getSecondMajorRequirements(secondMajor.code);
                setSecondMajorRequirements(data.requirements);
                getCompulsoryMods(data.requirements).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to fetch requirements for " + secondMajor.name + ": ", err);
            }
        }
        fetchRequirements();
    }, [secondMajor.code]);

    const handleRemoveSecondMajor = () => {
        const prevRequiredModIds = secondMajorRequirements.flatMap(group =>
            group.subgroups.map(subgroup => subgroup.id)
        );
        selectedModsHook.removeRequiredByIds(prevRequiredModIds);
        secondMajorHook.removeSecondMajor(secondMajor);
    };

    return (
        <div className="secondMajorCard">
            <Card.Root m={1}>
                <CloseButton
                    position="absolute"
                    top="2"
                    insetEnd="2"
                    size="sm"
                    onClick={handleRemoveSecondMajor}
                />
                <Card.Header>
                    <Card.Title>{secondMajor.name} (2nd Major)</Card.Title>
                </Card.Header>
                <Card.Body>
                    <RequirementGroupAccordion requirements={secondMajorRequirements} />
                </Card.Body>
            </Card.Root>
        </div>
    );
}
