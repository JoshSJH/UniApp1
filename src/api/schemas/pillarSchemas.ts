import type { ModuleDto } from "./requirementSchemas";

/** Raw GE pillar entry with residence/major overrides for GET /api/pillars */
export interface GeneralPillarDto {
    id: string;
    name: string;
    standard: ModuleDto[];
    overrides: Record<string, ModuleDto[]>;
}
