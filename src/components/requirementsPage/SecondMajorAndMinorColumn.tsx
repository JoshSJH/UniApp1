import { useState, useEffect } from 'react';

import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { AddRequirementButton } from "./AddRequirementButton";
import { SecondMajorCard } from './SecondMajorCard';
import { MinorCard } from './MinorCard';
import { getSecondMajorsList } from '../../api/getSecondMajors';
import { getMinorsList } from '../../api/getMinors';
import { RequirementOptionNode } from '../../types/AcademicRequirement';
import { AcademicSecondMajor } from '../../types/AcademicSecondMajor';
import { AcademicMinor } from '../../types/AcademicMinor';

export function SecondMajorAndMinorColumn() {
    const { secondMajorHook, minorHook } = useAcademicPlanContext();

    const [ secondMajorsMasterList, setSecondMajorsMasterList ] = useState<RequirementOptionNode[]>([]);
    const [ minorsMasterList, setMinorsMasterList ] = useState<RequirementOptionNode[]>([]);

    useEffect(() => {
        async function fetchLists() {
            try {
                const [ secondMajorsData, minorsData ] = await Promise.all([
                    getSecondMajorsList(),
                    getMinorsList(),
                ]);
                setSecondMajorsMasterList(secondMajorsData);
                setMinorsMasterList(minorsData);
            } catch (err) {
                console.error("Failed to fetch second majors / minors: ", err);
            }
        }
        fetchLists();
    }, []);

    const handleAddSecondMajor = (option: RequirementOptionNode) => {
        const secondMajor: AcademicSecondMajor = {
            name: option.name,
            code: option.code,
        };
        secondMajorHook.addSecondMajor(secondMajor);
    };

    const handleAddMinor = (option: RequirementOptionNode) => {
        const minor: AcademicMinor = {
            name: option.name,
            code: option.code,
        };
        minorHook.addMinor(minor);
    };

    return (
        <div className="secondMajorAndMinorColumn">
            {
                secondMajorHook.secondMajors.map(secondMajor => (
                    <SecondMajorCard key={secondMajor.code} secondMajor={secondMajor} />
                ))
            }
            <AddRequirementButton
                requirementType={"second major"}
                dropdownProps={secondMajorsMasterList}
                onAddRequirement={handleAddSecondMajor}
            />
            {
                minorHook.minors.map(minor => (
                    <MinorCard key={minor.code} minor={minor} />
                ))
            }
            <AddRequirementButton
                requirementType={"minor"}
                dropdownProps={minorsMasterList}
                onAddRequirement={handleAddMinor}
            />
        </div>
    );
}
