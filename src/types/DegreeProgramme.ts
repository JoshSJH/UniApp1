export interface DegreeProgramme {
    name: string;
    code: string;
    specIds: string[];
}

export function areDegreeProgrammesEqual(d1: DegreeProgramme, d2: DegreeProgramme): boolean {
    return d1.name === d2.name && d1.code === d2.code;
}
