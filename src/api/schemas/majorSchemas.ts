import type {
    MajorSpecialisationsConfig,
    RequirementGroup,
    RequirementOptionNode,
} from "../../types/AcademicRequirement";

/** Response payload for GET /api/majors */
export type GetMajorsListResponse = RequirementOptionNode[];

/** Response payload for GET /api/majors/:majorCode/requirements */
export interface GetMajorRequirementsResponse {
    majorCode: string;
    majorName: string;
    facultyCode: string;
    requirements: RequirementGroup[];
    specialisations?: MajorSpecialisationsConfig;
}
