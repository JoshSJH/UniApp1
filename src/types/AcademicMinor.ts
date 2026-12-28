export interface AcademicMinor {
    name: string;
}

export function areMinorsEqual(m1: AcademicMinor, m2: AcademicMinor): boolean {
    return m1.name === m2.name
}