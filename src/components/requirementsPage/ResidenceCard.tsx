import { useState, useEffect } from 'react';
import { Card, CloseButton } from '@chakra-ui/react';

import { getResidenceRequirements } from '../../api/getResidences';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { RequirementGroupAccordion } from './RequirementGroupAccordion';
import { RequirementGroup } from '../../types/AcademicRequirement';
import { Residence, noResidence } from '../../types/Residence';
import { getCompulsoryMods } from '../../util/getCompulsoryMods';

export function ResidenceCard({ residence }: { residence: Residence }) {
    const { residenceHook, selectedModsHook } = useAcademicPlanContext();
    const [ residenceRequirements, setResidenceRequirements ] = useState<RequirementGroup[]>([]);

    useEffect(() => {
        async function fetchResidenceRequirements() {
            try {
                const data = await getResidenceRequirements(residence.code);
                setResidenceRequirements(data.requirements);
                getCompulsoryMods(data.requirements).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to fetch requirements for " + residence.name + ": ", err);
            }
        }
        fetchResidenceRequirements();
    }, [residence.code]);

    const handleRemoveResidence = () => {
        const prevRequiredModIds = residenceRequirements.flatMap(group =>
            group.subgroups.map(subgroup => subgroup.id)
        );
        selectedModsHook.removeRequiredByIds(prevRequiredModIds);
        residenceHook.setResidence(noResidence);
    };

    return (
        <div className="residenceCard">
            <Card.Root m={1}>
                <CloseButton
                    position="absolute"
                    top="2"
                    insetEnd="2"
                    size="sm"
                    onClick={handleRemoveResidence}
                />
                <Card.Header>
                    <Card.Title>{residence.name}</Card.Title>
                </Card.Header>
                <Card.Body>
                    <RequirementGroupAccordion requirements={residenceRequirements} />
                </Card.Body>
            </Card.Root>
        </div>
    );
}
