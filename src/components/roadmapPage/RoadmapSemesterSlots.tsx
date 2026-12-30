import { Card, Carousel, Heading, HStack, IconButton } from '@chakra-ui/react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { useDroppable } from '@dnd-kit/react';

import { ACADEMIC_SEMESTERS_BY_YEAR, AcademicSemester } from "../../types/AcademicSemester"
import { useAcademicPlanContext } from '../../context/academicPlanContext/AcademicPlanContext';
import { DraggableModCard } from '../ModCard';

function RoadmapSemesterCard({ semester }: { semester: AcademicSemester }) {
    const { selectedModsHook } = useAcademicPlanContext();
    const { ref } = useDroppable({ id: semester.code });

    const semesterMods = selectedModsHook.mods.filter(mod => mod.semester === semester.code)

    return (
        <Card.Root ref={ref} minW="48vw" minH="50vh">
            <Card.Header>
                <Card.Title>{semester.name}</Card.Title>
            </Card.Header>
            <Card.Body>
                {
                    semesterMods.map(mod => (
                        <DraggableModCard key={mod.code} mod={mod} />
                    ))
                }
            </Card.Body>
        </Card.Root>
    )
}

export function RoadmapSemesterSlots() {
    return (
        <div className="roadmapSemesterSlots">
            <Carousel.Root slideCount={ACADEMIC_SEMESTERS_BY_YEAR.length}>
                <Carousel.Control justifyContent="center" gap="4">
                    <Carousel.PrevTrigger asChild>
                    <IconButton size="xs" variant="ghost">
                        <LuChevronLeft />
                    </IconButton>
                    </Carousel.PrevTrigger>

                    <Carousel.Context>
                        {
                            (carousel) => (
                                <Heading>{ACADEMIC_SEMESTERS_BY_YEAR[carousel.page]?.name}</Heading>
                            )
                        }
                    </Carousel.Context>

                    <Carousel.NextTrigger asChild>
                    <IconButton size="xs" variant="ghost">
                        <LuChevronRight />
                    </IconButton>
                    </Carousel.NextTrigger>
                </Carousel.Control>

                <Carousel.ItemGroup>
                    {
                        ACADEMIC_SEMESTERS_BY_YEAR.map((year, idx) => (
                            <Carousel.Item key={year.code} index={idx}>
                                <HStack justify="center">
                                    {
                                        year.semesters.map(sem => (
                                            <RoadmapSemesterCard key={sem.code} semester={sem} />
                                        ))
                                    }
                                </HStack>
                            </Carousel.Item>
                        ))
                    }
                </Carousel.ItemGroup>
            </Carousel.Root>
        </div>
    )
}