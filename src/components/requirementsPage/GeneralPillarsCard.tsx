import { useState, useEffect } from 'react';
import { Card } from '@chakra-ui/react';

import { getGeneralPillars } from '../../api/getGeneralPillars';
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { RequirementGroupAccordion } from './RequirementGroupAccordion';
import { RequirementGroup } from '../../types/AcademicRequirement';
import { getCompulsoryMods } from '../../util/getCompulsoryMods';

export function GeneralPillarsCard() {
    const { degreeProgrammeHook, residenceHook, selectedModsHook } = useAcademicPlanContext();
    const [ pillarRequirements, setPillarRequirements ] = useState<RequirementGroup[]>([]);

    const programmeCodesKey = degreeProgrammeHook.degreeProgrammes.map(p => p.code).join(",");

    useEffect(() => {
        let cancelled = false;
        let loadedSubgroupIds: string[] = [];

        async function fetchGeneralPillars() {
            try {
                const programmeCodes = degreeProgrammeHook.degreeProgrammes.map(p => p.code);
                const data = await getGeneralPillars(residenceHook.residence.code, programmeCodes);
                if (cancelled) return;

                loadedSubgroupIds = data.flatMap(group =>
                    group.subgroups.map(subgroup => subgroup.id)
                );
                setPillarRequirements(data);
                getCompulsoryMods(data).forEach(mod => selectedModsHook.addMod(mod));
            } catch (err) {
                console.error("Failed to fetch general pillars: ", err);
            }
        }
        fetchGeneralPillars();

        return () => {
            cancelled = true;
            if (loadedSubgroupIds.length > 0) {
                selectedModsHook.removeRequiredByIds(loadedSubgroupIds);
            }
        };
    }, [residenceHook.residence.code, programmeCodesKey]);

    return (
        <div className="generalPillarsCard">
            <Card.Root m={1}>
                <Card.Body>
                    <RequirementGroupAccordion requirements={pillarRequirements} />
                </Card.Body>
            </Card.Root>
        </div>
    );
}
