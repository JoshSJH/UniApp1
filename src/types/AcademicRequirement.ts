import { createAcademicModuleFromDto, type AcademicModule } from "./AcademicModule";
import type {
    GetRequirementsConfigResponse,
    MajorSpecialisationsDto,
    RequirementGroupDto,
    RequirementSubgroupDto,
} from "../api/schemas/requirementSchemas";
import { POOL_SEMESTER } from "./AcademicSemester";

export type RequirementType = "degree programme" | "second major" | "minor" | "residence";

/**
 * Tree node for nested requirement selection menus (e.g. Faculty -> Major).
 */
export interface RequirementOptionNode {
    name: string;
    code: string;
    subtypes: RequirementOptionNode[];
}

/**
 * Level 2: A leaf requirement bucket holding the modules that fulfill it.
 */
export interface RequirementSubgroup {
    id: string;
    name: string;
    description: string;
    isCompulsory: boolean;
    minCount: number;
    maxCount: number;
    mods: AcademicModule[];
}

/**
 * Level 1: A top-level requirement group holding subgroups.
 */
export interface RequirementGroup {
    id: string;
    name: string;
    description: string;
    selectionType: "all" | "oneOf" | "some";
    maxTotalCount: number | null;
    subgroups: RequirementSubgroup[];
}

/**
 * Major-only specialisation / focus area options.
 */
export interface MajorSpecialisationsConfig {
    minCount: number;
    maxCount: number;
    options: RequirementSubgroup[];
}

/**
 * Domain model for requirements (reusable across majors, minors, and residences).
 */
export interface RequirementsConfig {
    code: string;
    name: string;
    facultyCode: string;
    requirements: RequirementGroup[];
    specialisations: MajorSpecialisationsConfig | null;
}

export function createRequirementSubgroupFromDto(dto: RequirementSubgroupDto): RequirementSubgroup {
    return {
        id: dto.id,
        name: dto.name,
        description: dto.description ?? "",
        isCompulsory: dto.isCompulsory,
        minCount: dto.minCount,
        maxCount: dto.maxCount,
        mods: dto.mods.map(mod => createAcademicModuleFromDto(
            mod,
            dto.isCompulsory ? [dto.id] : [],
            mod.defaultSemester ?? POOL_SEMESTER.code
        )),
    };
}

export function createRequirementGroupFromDto(dto: RequirementGroupDto): RequirementGroup {
    return {
        id: dto.id,
        name: dto.name,
        description: dto.description ?? "",
        selectionType: dto.selectionType,
        maxTotalCount: dto.maxTotalCount ?? null,
        subgroups: dto.subgroups.map(createRequirementSubgroupFromDto),
    };
}

export function createMajorSpecialisationsFromDto(
    dto: MajorSpecialisationsDto
): MajorSpecialisationsConfig {
    return {
        minCount: dto.minCount,
        maxCount: dto.maxCount,
        options: dto.options.map(createRequirementSubgroupFromDto),
    };
}

export function createRequirementsConfigFromDto(
    dto: GetRequirementsConfigResponse
): RequirementsConfig {
    return {
        code: dto.code,
        name: dto.name,
        facultyCode: dto.facultyCode ?? "",
        requirements: dto.requirements.map(createRequirementGroupFromDto),
        specialisations: dto.specialisations
            ? createMajorSpecialisationsFromDto(dto.specialisations)
            : null,
    };
}
