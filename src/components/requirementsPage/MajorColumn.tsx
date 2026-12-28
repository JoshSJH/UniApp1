import { useState, useEffect } from 'react';
import { Box } from '@chakra-ui/react';

import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { AddRequirementButton } from "./AddRequirementButton";
import { RequirementOptionNode } from '../../types/AcademicRequirement';
import { AcademicMajor } from '../../types/AcademicMajor';
import { getMajorsList } from '../../api/getMajors';
import { MajorCard } from './MajorCard';

export function MajorColumn() {
    const { majorHook } = useAcademicPlanContext();

    const [ majorsMasterList, setMajorsMasterList ] = useState<RequirementOptionNode[]>([]);

    useEffect(() => {
        async function fetchMajorsMasterList() {
            try {
                const data = await getMajorsList();
                setMajorsMasterList(data)
            } catch (err) {
                console.error("Failed to fetch majors: ", err);
            }
        }
        fetchMajorsMasterList();
    }, [])

    const handleAddMajor = (majorOption: RequirementOptionNode) => {
        const major: AcademicMajor = {
            name: majorOption.name,
            code: majorOption.code,
            specIds: []
        }
        majorHook.addMajor(major);
    }

    return (
        <div className="majorColumn">
            {
                majorHook.majors.map(major => (
                    <MajorCard major={major} />
                ))
            }
            <AddRequirementButton 
                requirementType={"major"}
                dropdownProps={majorsMasterList}
                onAddRequirement={handleAddMajor}
            />
        </div>
    )
}