export interface Residence {
    name: string;
    code: string;
}

export const noResidence: Residence = {
    name: "noResidence",
    code: "none",
};

export function areResidencesEqual(r1: Residence, r2: Residence): boolean {
    return r1.name === r2.name && r1.code === r2.code;
}
