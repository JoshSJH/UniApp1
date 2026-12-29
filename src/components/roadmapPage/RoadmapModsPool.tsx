import { Card, ScrollArea, SimpleGrid } from "@chakra-ui/react";
import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { ModCard } from "../ModCard";

export function RoadmapModsPool() {
    const { selectedModsHook } = useAcademicPlanContext();

    return (
        <div className="roadmapModsPool">
            <Card.Root overflowY="hidden">
                <Card.Body>
                    <ScrollArea.Root maxH="30vh">
                        <ScrollArea.Viewport>
                            <ScrollArea.Content>
                                <SimpleGrid columns={4} w="full">
                                    {
                                        selectedModsHook.mods.map(mod => (
                                            <ModCard mod={mod} />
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