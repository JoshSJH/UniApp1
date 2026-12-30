import { Card, CloseButton } from '@chakra-ui/react';
import { useDraggable } from '@dnd-kit/react';

import { AcademicModule, isModRequired } from "../types/AcademicModule";
import { useAcademicPlanContext } from '../context/academicPlanContext/AcademicPlanContext';

export function ModCard({ 
    mod,
    onClick = () => {}
}: {
     mod: AcademicModule;
     onClick?: () => void;
}) {
    const { selectedModsHook } = useAcademicPlanContext();

    const handleRemoveMod = () => {
        selectedModsHook.removeMod(mod);
    }

    return (
        <div className="modCard">
            <Card.Root m={1} onClick={onClick}>
                {
                    !isModRequired(mod) && (
                        <CloseButton
                            position="absolute"
                            top="2"
                            insetEnd="2"
                            size="sm"
                            onClick={handleRemoveMod}
                        />
                    )
                }
                <Card.Header>
                    <Card.Title>{mod.code}</Card.Title>
                    <p role="doc-subtitle">{mod.name}</p>
                </Card.Header>
                <Card.Footer>
                    { 
                        mod.credits && (
                            <Card.Description>{mod.credits} units</Card.Description>
                        ) 
                    }
                </Card.Footer>
            </Card.Root>
        </div>
    )
}

export function DraggableModCard({ mod }: { mod: AcademicModule }) {
    const { ref, isDragging } = useDraggable({
        id: mod.code,
        data: { mod },
        disabled: mod.isSemesterLocked
    });

    return (
        <div ref={ref} style={{ opacity: isDragging ? 0.4 : 1 }}>
            <ModCard mod={mod} />
        </div>
    )
}