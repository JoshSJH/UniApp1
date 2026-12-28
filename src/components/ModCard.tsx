import { Card, CloseButton } from '@chakra-ui/react';

import { AcademicModule } from "../types/AcademicModule";
import { useAcademicPlanContext } from '../context/academicPlanContext/AcademicPlanContext';

export function ModCard({ 
    mod,
    enableDelete = true,
    onClick = () => {}
}: {
     mod: AcademicModule;
     enableDelete?: boolean;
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
                    enableDelete && (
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