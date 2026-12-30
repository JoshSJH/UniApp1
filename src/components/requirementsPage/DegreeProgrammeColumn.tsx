import { useState, useEffect } from 'react';

import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { AddRequirementButton } from "./AddRequirementButton";
import { RequirementOptionNode } from '../../types/AcademicRequirement';
import { DegreeProgramme } from '../../types/DegreeProgramme';
import { getDegreeProgrammesList } from '../../api/getDegreeProgrammes';
import { DegreeProgrammeCard } from './DegreeProgrammeCard';

export function DegreeProgrammeColumn() {
    const { degreeProgrammeHook } = useAcademicPlanContext();

    const [ programmesMasterList, setProgrammesMasterList ] = useState<RequirementOptionNode[]>([]);

    useEffect(() => {
        async function fetchProgrammesMasterList() {
            try {
                const data = await getDegreeProgrammesList();
                setProgrammesMasterList(data);
            } catch (err) {
                console.error("Failed to fetch degree programmes: ", err);
            }
        }
        fetchProgrammesMasterList();
    }, []);

    const handleAddDegreeProgramme = (programmeOption: RequirementOptionNode) => {
        const programme: DegreeProgramme = {
            name: programmeOption.name,
            code: programmeOption.code,
            specIds: [],
        };
        degreeProgrammeHook.addDegreeProgramme(programme);
    };

    return (
        <div className="degreeProgrammeColumn">
            {
                degreeProgrammeHook.degreeProgrammes.map(programme => (
                    <DegreeProgrammeCard key={programme.code} degreeProgramme={programme} />
                ))
            }
            <AddRequirementButton
                requirementType={"degree programme"}
                dropdownProps={programmesMasterList}
                onAddRequirement={handleAddDegreeProgramme}
            />
        </div>
    );
}
