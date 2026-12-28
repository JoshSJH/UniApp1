import type { AcademicModule } from "./AcademicModule";

export type RequirementType = "major" | "minor" | "residence";

/**
 * Tree node for nested requirement selection menus (e.g. Faculty -> Major).
 */
export interface RequirementOptionNode {
    name: string;
    code: string;
    subtypes: RequirementOptionNode[];
}

/**
 * Level 2: A leaf requirement bucket holding the modules that fulfill it.
 */
export interface RequirementSubgroup {
    id: string;
    name: string;
    description?: string;
    isCompulsory: boolean;
    minCount: number;
    maxCount: number;
    mods: AcademicModule[];
}

/**
 * Level 1: A top-level requirement group holding subgroups.
 */
export interface RequirementGroup {
    id: string;
    name: string;
    description?: string;
    selectionType: "all" | "oneOf";
    subgroups: RequirementSubgroup[];
}

/**
 * Major-only specialisation / focus area options.
 */
export interface MajorSpecialisationsConfig {
    minCount: number;
    maxCount: number;
    options: RequirementSubgroup[];
}
