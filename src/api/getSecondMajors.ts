import secondMajorsList from '../data/secondMajors/secondMajorsList.json';
import secondMajorRequirements from '../data/secondMajors/secondMajorRequirements.json';
import {
    createRequirementsConfigFromDto,
    type RequirementOptionNode,
    type RequirementsConfig,
} from '../types/AcademicRequirement';
import type { GetRequirementsConfigResponse } from './schemas/requirementSchemas';

export async function getSecondMajorsList(): Promise<RequirementOptionNode[]> {
    return secondMajorsList;
}

export async function getSecondMajorRequirements(secondMajorCode: string): Promise<RequirementsConfig> {
    const data = (secondMajorRequirements as Record<string, GetRequirementsConfigResponse>)[secondMajorCode];

    if (!data) {
        throw new Error(`No requirements found for second major: ${secondMajorCode}`);
    }

    return createRequirementsConfigFromDto(data);
}
