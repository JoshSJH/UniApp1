export interface AcademicModule {
    name: string;
    code: string;
    credits?: number;
    requirementId?: string;
}

export function areModsEqual(m1: AcademicModule, m2: AcademicModule): boolean {
    return m1.name === m2.name && m1.code === m2.code;
}
