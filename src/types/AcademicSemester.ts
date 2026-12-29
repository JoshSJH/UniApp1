export type SemesterCode =
    | "pool"
    | "y1s1"
    | "y1s2"
    | "y2s1"
    | "y2s2"
    | "y3s1"
    | "y3s2"
    | "y4s1"
    | "y4s2";

type YearCode = "y1" | "y2" | "y3" | "y4";

interface AcademicYear {
    name: string;
    code: YearCode;
    semesters: AcademicSemester[];
}

export interface AcademicSemester {
    name: string;
    code: SemesterCode;
}

export const POOL_SEMESTER: AcademicSemester = {
    name: "Unallocated Pool",
    code: "pool",
};

export const ACADEMIC_SEMESTERS_BY_YEAR: AcademicYear[] = [
    {
        name: "Year 1",
        code: "y1",
        semesters: [
            { name: "Year 1 Sem 1", code: "y1s1" },
            { name: "Year 1 Sem 2", code: "y1s2" }
        ]
    },
    {
        name: "Year 2",
        code: "y2",
        semesters: [
            { name: "Year 2 Sem 1", code: "y2s1" },
            { name: "Year 2 Sem 2", code: "y2s2" }
        ]
    },
    {
        name: "Year 3",
        code: "y3",
        semesters: [
            { name: "Year 3 Sem 1", code: "y3s1" },
            { name: "Year 3 Sem 2", code: "y3s2" },
        ]
    },
    {
        name: "Year 4",
        code: "y4",
        semesters: [
            { name: "Year 4 Sem 1", code: "y4s1" },
        { name: "Year 4 Sem 2", code: "y4s2" },
        ]
    }
];


export function areSemestersEqual(s1: AcademicSemester, s2: AcademicSemester): boolean {
    return s1.code === s2.code;
}