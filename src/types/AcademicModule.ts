import type { ModuleDto } from "../api/schemas/requirementSchemas";
import { SemesterCode } from "./AcademicSemester";

export interface AcademicModule {
    name: string;
    code: string;
    credits: number;
    requiredByIds: string[];
    semester: SemesterCode;
    isSemesterLocked: boolean;
}

export function createAcademicModuleFromDto(
    dto: ModuleDto,
    requiredByIds: string[],
    semester: SemesterCode
): AcademicModule {
    return {
        code: dto.code,
        name: dto.name,
        credits: dto.credits ?? 4,
        requiredByIds,
        semester,
        isSemesterLocked: Boolean(dto.defaultSemester),
    };
}

export function isModRequired(mod: AcademicModule): boolean {
    return mod.requiredByIds.length > 0;
}

export function areModsEqual(m1: AcademicModule, m2: AcademicModule): boolean {
    return m1.name === m2.name && m1.code === m2.code;
}
