export interface AcademicSecondMajor {
    name: string;
    code: string;
}

export function areSecondMajorsEqual(m1: AcademicSecondMajor, m2: AcademicSecondMajor): boolean {
    return m1.name === m2.name && m1.code === m2.code;
}
