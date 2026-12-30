import minorsList from '../data/minors/minorsList.json';
import minorRequirements from '../data/minors/minorRequirements.json';
import {
    createRequirementsConfigFromDto,
    type RequirementOptionNode,
    type RequirementsConfig,
} from '../types/AcademicRequirement';
import type { GetRequirementsConfigResponse } from './schemas/requirementSchemas';

export async function getMinorsList(): Promise<RequirementOptionNode[]> {
    return minorsList;
}

export async function getMinorRequirements(minorCode: string): Promise<RequirementsConfig> {
    const data = (minorRequirements as Record<string, GetRequirementsConfigResponse>)[minorCode];

    if (!data) {
        throw new Error(`No requirements found for minor: ${minorCode}`);
    }

    return createRequirementsConfigFromDto(data);
}
