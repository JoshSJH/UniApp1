import { useState, useEffect } from 'react';
import { Card, CloseButton } from '@chakra-ui/react';

import { getMinorRequirements } from '../../api/getMinors';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { RequirementGroupAccordion } from './RequirementGroupAccordion';
import { AcademicMinor } from '../../types/AcademicMinor';
import { RequirementGroup } from '../../types/AcademicRequirement';
import { getCompulsoryMods } from '../../util/getCompulsoryMods';

export function MinorCard({ minor }: { minor: AcademicMinor }) {
    const { minorHook, selectedModsHook } = useAcademicPlanContext();
    const [ minorRequirements, setMinorRequirements ] = useState<RequirementGroup[]>([]);

    useEffect(() => {
        async function fetchRequirements() {
            try {
                const data = await getMinorRequirements(minor.code);
                setMinorRequirements(data.requirements);
                getCompulsoryMods(data.requirements).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to fetch requirements for " + minor.name + ": ", err);
            }
        }
        fetchRequirements();
    }, [minor.code]);

    const handleRemoveMinor = () => {
        const prevRequiredModIds = minorRequirements.flatMap(group =>
            group.subgroups.map(subgroup => subgroup.id)
        );
        selectedModsHook.removeRequiredByIds(prevRequiredModIds);
        minorHook.removeMinor(minor);
    };

    return (
        <div className="minorCard">
            <Card.Root m={1}>
                <CloseButton
                    position="absolute"
                    top="2"
                    insetEnd="2"
                    size="sm"
                    onClick={handleRemoveMinor}
                />
                <Card.Header>
                    <Card.Title>{minor.name} (Minor)</Card.Title>
                </Card.Header>
                <Card.Body>
                    <RequirementGroupAccordion requirements={minorRequirements} />
                </Card.Body>
            </Card.Root>
        </div>
    );
}
