import { DragDropProvider, DragEndEvent, DragOverlay } from "@dnd-kit/react";
import { ModCard } from "../components/ModCard";
import { RoadmapModsPool } from "../components/roadmapPage/RoadmapModsPool";
import { RoadmapSemesterSlots } from "../components/roadmapPage/RoadmapSemesterSlots";
import { useAcademicPlanContext } from "../context/academicPlanContext/AcademicPlanContext";
import { AcademicModule } from "../types/AcademicModule";
import { SemesterCode } from "../types/AcademicSemester";

export function RoadmapPlanner() {
    const { selectedModsHook } = useAcademicPlanContext();

    const onDragEnd = (event: DragEndEvent) => {
        if (event.canceled) return;
        
        const { source, target } = event.operation;
        if (!source || !target) return; 
        
        selectedModsHook.setModSemester(source.id as string, target.id as SemesterCode);
    }

    return (
        <div className="roadmapPlanner">
            <DragDropProvider onDragEnd={onDragEnd}>
                <RoadmapModsPool />
                <RoadmapSemesterSlots />
                <DragOverlay>
                    {(source) =>
                        source.data?.mod
                            ? <ModCard mod={source.data.mod as AcademicModule} />
                            : null
                    }
                </DragOverlay>
            </DragDropProvider>
        </div>
    )
}