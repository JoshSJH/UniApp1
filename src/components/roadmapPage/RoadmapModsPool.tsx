import { Card, ScrollArea, SimpleGrid } from "@chakra-ui/react";
import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { DraggableModCard } from "../ModCard";
import { POOL_SEMESTER } from "../../types/AcademicSemester";
import { useDroppable } from "@dnd-kit/react";

export function RoadmapModsPool() {
    const { selectedModsHook } = useAcademicPlanContext();
    const { ref } = useDroppable({ id: POOL_SEMESTER.code });

    const poolMods = selectedModsHook.mods.filter(mod => mod.semester == "pool");

    return (
        <div className="roadmapModsPool">
            <Card.Root ref={ref} minH="120px" overflowY="hidden">
                <Card.Body>
                    <ScrollArea.Root maxH="30vh">
                        <ScrollArea.Viewport>
                            <ScrollArea.Content>
                                <SimpleGrid columns={4} w="full">
                                    {
                                        poolMods.map(mod => (
                                            <DraggableModCard key={mod.code} mod={mod} />
                                        ))
                                    }
                                </SimpleGrid>
                            </ScrollArea.Content>
                        </ScrollArea.Viewport>
                        <ScrollArea.Scrollbar />
                    </ScrollArea.Root>
                </Card.Body>
            </Card.Root>
        </div>
    )
}