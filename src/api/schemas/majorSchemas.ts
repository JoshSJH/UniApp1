import type { RequirementOptionNode } from "../../types/AcademicRequirement";

/** Raw module shape returned by the API / JSON */
export interface ModuleDto {
    code: string;
    name: string;
    credits?: number;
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
}

/** Raw requirement group shape returned by the API / JSON */
export interface RequirementGroupDto {
    id: string;
    name: string;
    description?: string;
    selectionType: "all" | "oneOf";
    subgroups: RequirementSubgroupDto[];
}

/** Raw specialisations config returned by the API / JSON */
export interface MajorSpecialisationsDto {
    minCount: number;
    maxCount: number;
    options: RequirementSubgroupDto[];
}

/** Response payload for GET /api/majors */
export type GetMajorsListResponse = RequirementOptionNode[];

/** Response payload for GET /api/majors/:majorCode/requirements */
export interface GetMajorRequirementsResponse {
    majorCode: string;
    majorName: string;
    facultyCode: string;
    requirements: RequirementGroupDto[];
    specialisations?: MajorSpecialisationsDto;
}
