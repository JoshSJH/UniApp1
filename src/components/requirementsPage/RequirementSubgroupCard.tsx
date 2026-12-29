import { Button, Card, CloseButton, Popover, Portal, ScrollArea } from '@chakra-ui/react';

import { ModCard } from '../ModCard';
import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { SelectedModsHookType } from "../../context/academicPlanContext/useSelectedModsHook";
import { RequirementSubgroup } from "../../types/AcademicRequirement";
import { AcademicModule, areModsEqual } from '../../types/AcademicModule';

function AddModPopoverButton({ subgroup, selectedModsHook }: {
    subgroup: RequirementSubgroup;
    selectedModsHook: SelectedModsHookType;
}) {
    const handleAddMod = (mod: AcademicModule) => {
        selectedModsHook.addMod(mod);
    };

    return (
        <Popover.Root positioning={{ placement: "bottom-start", sameWidth: true }}>
            <Popover.Trigger asChild>
                <Button variant="outline">Add Mod</Button>
            </Popover.Trigger>
            <Portal>
                <Popover.Positioner>
                    <Popover.Content>
                        <Popover.Arrow />
                        <Popover.Body overflow="hidden">
                            <ScrollArea.Root maxH="calc(var(--available-height) - 2rem)">
                                <ScrollArea.Viewport>
                                    <ScrollArea.Content>
                                        {
                                            subgroup.mods
                                                .filter(mod => !selectedModsHook.mods.some((selectedMod) => areModsEqual(selectedMod, mod)))
                                                .map(mod => (
                                                    <Popover.CloseTrigger key={mod.code} asChild>
                                                        <ModCard
                                                            mod={mod}
                                                            onClick={() => handleAddMod(mod)}
                                                        />
                                                    </Popover.CloseTrigger>
                                                ))
                                        }
                                    </ScrollArea.Content>
                                </ScrollArea.Viewport>
                                <ScrollArea.Scrollbar />
                            </ScrollArea.Root>
                        </Popover.Body>
                    </Popover.Content>
                </Popover.Positioner>
            </Portal>
        </Popover.Root>
    );
}

export function RequirementSubgroupCard({ subgroup, enableClose = true, onClose = () => {}, canAddMore = true }: {
    subgroup: RequirementSubgroup;
    enableClose?: boolean;
    onClose?: (id: string) => void;
    canAddMore?: boolean;
}) {
    const { selectedModsHook } = useAcademicPlanContext();
    const existingMods = selectedModsHook.mods.filter(selected =>
        subgroup.mods.some(eligible => areModsEqual(eligible, selected))
    );

    return (
        <Card.Root m={1}>
            <Card.Header>
                <Card.Title>{subgroup.name}</Card.Title>
                {
                    enableClose && (
                        <CloseButton
                            position="absolute"
                            top="2"
                            insetEnd="2"
                            size="sm"
                            onClick={() => onClose(subgroup.id)}
                        />
                    )
                }
            </Card.Header>
            <Card.Body>
                {existingMods.map(mod => (<ModCard key={mod.code} mod={mod} />))}
                {
                    canAddMore && (existingMods.length < subgroup.maxCount) && (
                        <AddModPopoverButton subgroup={subgroup} selectedModsHook={selectedModsHook} />
                    )
                }
            </Card.Body>
        </Card.Root>
    );
}
