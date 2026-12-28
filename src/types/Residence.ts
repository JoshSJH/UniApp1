export interface Residence {
    name: string;
}

export const noResidence: Residence = {
    name: "noResidence"
}

export function areResidencesEqual(r1: Residence, r2: Residence): boolean {
    return r1.name === r2.name
}