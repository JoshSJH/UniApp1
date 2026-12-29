import { areModsEqual, type AcademicModule } from "../types/AcademicModule";
import type { RequirementGroup, RequirementSubgroup } from "../types/AcademicRequirement";

export function countSelectedInSubgroup(
    selectedMods: AcademicModule[],
    subgroup: RequirementSubgroup
): number {
    return selectedMods.filter(selected =>
        subgroup.mods.some(eligible => areModsEqual(eligible, selected))
    ).length;
}

export function canAddToSubgroup(
    requirementGroup: RequirementGroup,
    subgroup: RequirementSubgroup,
    selectedMods: AcademicModule[]
): boolean {
    if (requirementGroup.maxTotalCount === null) return true;

    const groupSelectedCount = requirementGroup.subgroups.reduce(
        (sum, sub) => sum + countSelectedInSubgroup(selectedMods, sub),
        0
    );

    const reservedForOthers = requirementGroup.subgroups
        .filter(other => other.id !== subgroup.id)
        .reduce(
            (sum, other) => sum + Math.max(0, other.minCount - countSelectedInSubgroup(selectedMods, other)),
            0
        );

    return groupSelectedCount + reservedForOthers < requirementGroup.maxTotalCount;
}
