import generalPillars from '../data/pillars/generalPillars.json';
import degreeProgrammesList from '../data/degreeProgrammes/degreeProgrammesList.json';
import {
    createRequirementGroupFromDto,
    type RequirementGroup,
} from '../types/AcademicRequirement';
import type { GeneralPillarDto } from './schemas/pillarSchemas';
import type { ModuleDto } from './schemas/requirementSchemas';

const programmeToFaculty = new Map<string, string>(
    degreeProgrammesList.flatMap(faculty =>
        faculty.subtypes.map(programme => [programme.code, faculty.code] as const)
    )
);

function resolvePillarMods(
    pillar: GeneralPillarDto,
    residenceCode: string,
    programmeCodes: string[]
): ModuleDto[] {
    if (residenceCode !== "none" && pillar.overrides[residenceCode]) {
        return pillar.overrides[residenceCode];
    }

    for (const programmeCode of programmeCodes) {
        if (pillar.overrides[programmeCode]) {
            return pillar.overrides[programmeCode];
        }
    }

    for (const programmeCode of programmeCodes) {
        const facultyCode = programmeToFaculty.get(programmeCode);
        if (facultyCode && pillar.overrides[facultyCode]) {
            return pillar.overrides[facultyCode];
        }
    }

    return pillar.standard;
}

export async function getGeneralPillars(
    residenceCode: string,
    programmeCodes: string[]
): Promise<RequirementGroup[]> {
    const pillars = generalPillars as GeneralPillarDto[];

    return [
        createRequirementGroupFromDto({
            id: "university-general-pillars",
            name: "University General Pillars",
            selectionType: "all",
            subgroups: pillars.map(pillar => {
                const mods = resolvePillarMods(pillar, residenceCode, programmeCodes);
                return {
                    id: `${pillar.id}-mods`,
                    name: pillar.name,
                    isCompulsory: mods.length === 1,
                    minCount: 1,
                    maxCount: 1,
                    mods,
                };
            }),
        }),
    ];
}
