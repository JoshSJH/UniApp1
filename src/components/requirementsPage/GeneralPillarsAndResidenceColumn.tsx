import { useState, useEffect } from 'react';

import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { AddRequirementButton } from "./AddRequirementButton";
import { GeneralPillarsCard } from './GeneralPillarsCard';
import { ResidenceCard } from './ResidenceCard';
import { getResidencesList } from '../../api/getResidences';
import { RequirementOptionNode } from '../../types/AcademicRequirement';
import { Residence, areResidencesEqual, noResidence } from '../../types/Residence';

export function GeneralPillarsAndResidenceColumn() {
    const { residenceHook } = useAcademicPlanContext();

    const [ residencesMasterList, setResidencesMasterList ] = useState<RequirementOptionNode[]>([]);

    useEffect(() => {
        async function fetchResidencesMasterList() {
            try {
                const data = await getResidencesList();
                setResidencesMasterList(data);
            } catch (err) {
                console.error("Failed to fetch residences: ", err);
            }
        }
        fetchResidencesMasterList();
    }, []);

    const handleAddResidence = (residenceOption: RequirementOptionNode) => {
        const residence: Residence = {
            name: residenceOption.name,
            code: residenceOption.code,
        };
        residenceHook.setResidence(residence);
    };

    const hasResidence = !areResidencesEqual(residenceHook.residence, noResidence);

    return (
        <div className="generalPillarsAndResidenceColumn">
            <GeneralPillarsCard />
            {
                hasResidence
                    ? <ResidenceCard residence={residenceHook.residence} />
                    : (
                        <AddRequirementButton
                            requirementType={"residence"}
                            dropdownProps={residencesMasterList}
                            onAddRequirement={handleAddResidence}
                        />
                    )
            }
        </div>
    );
}
