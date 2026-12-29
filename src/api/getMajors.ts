import majorsList from '../data/majors/majorsList.json';
import majorRequirements from '../data/majors/majorRequirements.json';
import {
    createRequirementsConfigFromDto,
    type RequirementsConfig,
} from '../types/AcademicRequirement';
import type {
    GetMajorsListResponse,
    GetMajorRequirementsResponse,
} from './schemas/majorSchemas';

export async function getMajorsList(): Promise<GetMajorsListResponse> {
    return majorsList;
}

export async function getMajorRequirements(majorCode: string): Promise<RequirementsConfig> {
    const data = (majorRequirements as Record<string, GetMajorRequirementsResponse>)[majorCode];

    if (!data) {
        throw new Error(`No requirements found for major: ${majorCode}`);
    }

    return createRequirementsConfigFromDto(data);
}
