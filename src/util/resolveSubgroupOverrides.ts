import degreeProgrammesList from '../data/degreeProgrammes/degreeProgrammesList.json';
import type {
    ModuleDto,
    RequirementGroupDto,
    RequirementSubgroupDto,
} from '../api/schemas/requirementSchemas';

const programmeToFaculty = new Map<string, string>(
    degreeProgrammesList.flatMap(faculty =>
        faculty.subtypes.map(programme => [programme.code, faculty.code] as const)
    )
);

const DEFAULT_OVERRIDE_ORDER = ["programme", "residence", "faculty"];

function matchOverrideMods(
    overrides: Record<string, ModuleDto[]>,
    order: string[],
    residenceCode: string,
    programmeCodes: string[]
): ModuleDto[] | null {
    for (const slot of order) {
        if (slot === "residence") {
            if (residenceCode !== "none" && overrides[residenceCode]) {
                return overrides[residenceCode];
            }
        } else if (slot === "programme") {
            for (const code of programmeCodes) {
                if (overrides[code]) return overrides[code];
            }
        } else if (slot === "faculty") {
            for (const code of programmeCodes) {
                const facultyCode = programmeToFaculty.get(code);
                if (facultyCode && overrides[facultyCode]) {
                    return overrides[facultyCode];
                }
            }
        } else if (
            (slot === residenceCode || programmeCodes.includes(slot)) &&
            overrides[slot]
        ) {
            return overrides[slot];
        }
    }

    return null;
}

export function resolveSubgroupOverrides(
    subgroup: RequirementSubgroupDto,
    residenceCode: string,
    programmeCodes: string[]
): RequirementSubgroupDto {
    if (!subgroup.overrides) return subgroup;

    const order = subgroup.overrideOrder ?? DEFAULT_OVERRIDE_ORDER;
    const matchedMods = matchOverrideMods(subgroup.overrides, order, residenceCode, programmeCodes);

    if (!matchedMods) return subgroup;

    return {
        ...subgroup,
        mods: matchedMods,
        isCompulsory: matchedMods.length === 1,
    };
}

export function resolveGroupOverrides(
    group: RequirementGroupDto,
    residenceCode: string,
    programmeCodes: string[]
): RequirementGroupDto {
    return {
        ...group,
        subgroups: group.subgroups.map(sub =>
            resolveSubgroupOverrides(sub, residenceCode, programmeCodes)
        ),
    };
}
