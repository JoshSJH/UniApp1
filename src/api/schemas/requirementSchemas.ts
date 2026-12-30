import type { SemesterCode } from "../../types/AcademicSemester";

/** Raw module shape returned by the API / JSON */
export interface ModuleDto {
    code: string;
    name: string;
    credits?: number;
    defaultSemester?: SemesterCode;
}

/** Raw requirement subgroup shape returned by the API / JSON */
export interface RequirementSubgroupDto {
    id: string;
    name: string;
    description?: string;
    isCompulsory: boolean;
    minCount: number;
    maxCount: number;
    mods: ModuleDto[];
    overrides?: Record<string, ModuleDto[]>;
    overrideOrder?: string[];
}

/** Raw forequirement group shape returned by the API / JSON */
export interface RequirementGroupDto {
    id: string;
    name: string;
    description?: string;
    selectionType: "all" | "oneOf" | "some";
    maxTotalCount?: number;
    subgroups: RequirementSubgroupDto[];
}

/** Raw specialisations config returned by the API / JSON */
export interface MajorSpecialisationsDto {
    minCount: number;
    maxCount: number;
    options: RequirementSubgroupDto[];
}

/** Unified response payload for requirements configs (majors, minors, residences) */
export interface GetRequirementsConfigResponse {
    code: string;
    name: string;
    facultyCode?: string;
    requirements: RequirementGroupDto[];
    specialisations?: MajorSpecialisationsDto;
}
