import generalPillars from '../data/pillars/generalPillars.json';
import {
    createRequirementGroupFromDto,
    type RequirementGroup,
} from '../types/AcademicRequirement';
import { resolveGroupOverrides } from '../util/resolveSubgroupOverrides';
import type { RequirementGroupDto } from './schemas/requirementSchemas';

export async function getGeneralPillars(
    residenceCode: string,
    programmeCodes: string[]
): Promise<RequirementGroup[]> {
    const resolved = resolveGroupOverrides(
        generalPillars as RequirementGroupDto,
        residenceCode,
        programmeCodes
    );

    return [createRequirementGroupFromDto(resolved)];
}
