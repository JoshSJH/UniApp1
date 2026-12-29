import type { ModuleDto } from "../api/schemas/majorSchemas";

export interface AcademicModule {
    name: string;
    code: string;
    credits: number;
    requirementId: string;
    isRequired: boolean;
}

export function createAcademicModuleFromDto(
    dto: ModuleDto,
    requirementId: string,
    isRequired: boolean
): AcademicModule {
    return {
        code: dto.code,
        name: dto.name,
        credits: dto.credits ?? 4,
        requirementId,
        isRequired,
    };
}

export function areModsEqual(m1: AcademicModule, m2: AcademicModule): boolean {
    return m1.name === m2.name && m1.code === m2.code;
}
