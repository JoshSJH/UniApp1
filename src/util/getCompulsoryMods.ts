import type { AcademicModule } from "../types/AcademicModule";
import type { RequirementGroup } from "../types/AcademicRequirement";

export function getCompulsoryMods(groups: RequirementGroup[]): AcademicModule[] {
    return groups.flatMap(group => {
        if (group.selectionType === "oneOf") return [];
        return group.subgroups.flatMap(subgroup =>
            subgroup.isCompulsory ? subgroup.mods : []
        );
    });
}
