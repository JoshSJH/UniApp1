import { useState, useEffect } from 'react';
import { Card, CloseButton } from '@chakra-ui/react';

import { getMajorRequirements } from '../../api/getMajors';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { ModSelectorsByRequirements } from './ModSelectorsByRequirements';
import { AcademicMajor } from '../../types/AcademicMajor';
import { AcademicModule } from '../../types/AcademicModule';
import { RequirementGroup } from '../../types/AcademicRequirement';

function getCompulsoryMods(groups: RequirementGroup[]): AcademicModule[] {
    return groups.flatMap(group => {
        if (!group.isCompulsory) return [];
        return group.subgroups.flatMap(subgroup =>
            subgroup.isCompulsory
                ? subgroup.mods.map(mod => ({ ...mod, requirementId: subgroup.id }))
                : []
        );
    });
}

export function MajorCard({ major }: { major: AcademicMajor }) {
    const { majorHook, selectedModsHook } = useAcademicPlanContext();
    const [ majorRequirements, setMajorRequirements ] = useState<RequirementGroup[]>([]);

    useEffect(() => {
        async function fetchMajorRequirements() {
            try {
                const data = await getMajorRequirements(major.code);
                setMajorRequirements(data.requirements);
                getCompulsoryMods(data.requirements).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to catch requirements for " + major.name + ": ", err);
            }
        }
        fetchMajorRequirements();
    }, [major.code]);

    const handleRemoveMajor = () => {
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
                    <ModSelectorsByRequirements requirements={majorRequirements} />
                </Card.Body>
            </Card.Root>
        </div>
    )
}