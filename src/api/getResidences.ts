import residencesList from '../data/residences/residencesList.json';
import residenceRequirements from '../data/residences/residenceRequirements.json';
import {
    createRequirementsConfigFromDto,
    type RequirementOptionNode,
    type RequirementsConfig,
} from '../types/AcademicRequirement';
import { resolveGroupOverrides } from '../util/resolveSubgroupOverrides';
import type { GetRequirementsConfigResponse } from './schemas/requirementSchemas';

export async function getResidencesList(): Promise<RequirementOptionNode[]> {
    return residencesList;
}

export async function getResidenceRequirements(
    residenceCode: string,
    programmeCodes: string[] = []
): Promise<RequirementsConfig> {
    const data = (residenceRequirements as Record<string, GetRequirementsConfigResponse>)[residenceCode];

    if (!data) {
        throw new Error(`No requirements found for residence: ${residenceCode}`);
    }

    const resolved: GetRequirementsConfigResponse = {
        ...data,
        requirements: data.requirements.map(group =>
            resolveGroupOverrides(group, residenceCode, programmeCodes)
        ),
    };

    return createRequirementsConfigFromDto(resolved);
}
