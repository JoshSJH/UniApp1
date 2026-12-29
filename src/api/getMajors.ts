import majorsList from '../data/majors/majorsList.json';
import majorRequirements from '../data/majors/majorRequirements.json';
import {
    createRequirementsConfigFromDto,
    type RequirementOptionNode,
    type RequirementsConfig,
} from '../types/AcademicRequirement';
import type { GetRequirementsConfigResponse } from './schemas/requirementSchemas';

export async function getMajorsList(): Promise<RequirementOptionNode[]> {
    return majorsList;
}

export async function getMajorRequirements(majorCode: string): Promise<RequirementsConfig> {
    const data = (majorRequirements as Record<string, GetRequirementsConfigResponse>)[majorCode];

    if (!data) {
        throw new Error(`No requirements found for major: ${majorCode}`);
    }

    return createRequirementsConfigFromDto(data);
}
