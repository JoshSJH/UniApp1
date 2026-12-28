export interface AcademicMajor {
    name: string;
    code: string;
    specIds: string[];
}

export function areMajorsEqual(m1: AcademicMajor, m2: AcademicMajor): boolean {
    return m1.name === m2.name && m1.code == m2.code;
}