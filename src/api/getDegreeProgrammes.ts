import degreeProgrammesList from '../data/degreeProgrammes/degreeProgrammesList.json';
import degreeProgrammeRequirements from '../data/degreeProgrammes/degreeProgrammeRequirements.json';
import {
    createRequirementsConfigFromDto,
    type RequirementOptionNode,
    type RequirementsConfig,
} from '../types/AcademicRequirement';
import type { GetRequirementsConfigResponse } from './schemas/requirementSchemas';

export async function getDegreeProgrammesList(): Promise<RequirementOptionNode[]> {
    return degreeProgrammesList;
}

export async function getDegreeProgrammeRequirements(programmeCode: string): Promise<RequirementsConfig> {
    const data = (degreeProgrammeRequirements as Record<string, GetRequirementsConfigResponse>)[programmeCode];

    if (!data) {
        throw new Error(`No requirements found for degree programme: ${programmeCode}`);
    }

    return createRequirementsConfigFromDto(data);
}
