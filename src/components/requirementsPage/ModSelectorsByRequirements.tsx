import { useState } from 'react';
import { Accordion, Box, Button, Card, Menu, Popover, Portal, ScrollArea } from '@chakra-ui/react';

import { ModCard } from '../ModCard';
import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { SelectedModsHookType } from "../../context/academicPlanContext/useSelectedModsHook";
import { RequirementGroup, RequirementSubgroup } from "../../types/AcademicRequirement";
import { AcademicModule, areModsEqual } from '../../types/AcademicModule';


function ModSelectorByRequirementButton({ subgroup, selectedModsHook }: {
    subgroup: RequirementSubgroup,
    selectedModsHook: SelectedModsHookType
}) {

    const handleAddMod = (mod: AcademicModule) => {
        selectedModsHook.addMod({...mod, requirementId: subgroup.id});
    }

    return (
        <Popover.Root positioning={{ placement: "bottom-start", sameWidth: true}}>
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
                                                <ModCard 
                                                    mod={mod} 
                                                    enableDelete={false}
                                                    onClick={() => handleAddMod(mod)}
                                                />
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
    )
}

function SubgroupCard({ subgroup }: { subgroup: RequirementSubgroup }) {
    const { selectedModsHook } = useAcademicPlanContext();
    const existingMods = selectedModsHook.mods.filter(mod => mod.requirementId === subgroup.id);

    return (
        <Card.Root m={1}>
            <Card.Header>
                <Card.Title>{subgroup.name}</Card.Title>
            </Card.Header>
            <Card.Body>
                { existingMods.map(mod => (<ModCard mod={mod} enableDelete={!subgroup.isCompulsory}/>)) }
                {
                    (existingMods.length < subgroup.maxCount) && (
                        <ModSelectorByRequirementButton subgroup={subgroup} selectedModsHook={selectedModsHook} />
                    )
                }
            </Card.Body>
        </Card.Root>
    );
}

function NonCompulsorySubgroupSelector({ requirementGroup }: { requirementGroup: RequirementGroup }) {
    const [selectedSubgroups, setSelectedSubgroups] = useState<RequirementSubgroup[]>([]);

    return (
        <Box>
            {
                selectedSubgroups.map(sub => (
                    <SubgroupCard key={sub.id} subgroup={sub} />
                ))
            }
            {
                (selectedSubgroups.length < requirementGroup.maxCount) && (
                    <Menu.Root positioning={{ placement: "bottom-start" }}>
                        <Menu.Trigger asChild>
                            <Button variant="outline">Select {requirementGroup.name}</Button>
                        </Menu.Trigger>
                        <Portal>
                            <Menu.Positioner>
                                <Menu.Content>
                                    {requirementGroup.subgroups.map(sub => (
                                        <Menu.Item
                                            key={sub.id}
                                            value={sub.id}
                                            onClick={() => setSelectedSubgroups(prev => [...prev, sub])}
                                        >
                                            {sub.name}
                                        </Menu.Item>
                                    ))}
                                </Menu.Content>
                            </Menu.Positioner>
                        </Portal>
                    </Menu.Root>
                )
            }
        </Box>
    );
}

export function ModSelectorsByRequirements({ requirements }: { requirements: RequirementGroup[] }) {
    return (
        <div className="modSelectorsByRequirements">
            <Accordion.Root>
                {
                    requirements.map(requirementGroup => (
                        <Accordion.Item key={requirementGroup.id} value={requirementGroup.id}>
                            <Accordion.ItemTrigger>
                                {requirementGroup.name}
                                <Accordion.ItemIndicator />
                            </Accordion.ItemTrigger>
                            <Accordion.ItemContent>
                                {
                                    requirementGroup.isCompulsory
                                        ? requirementGroup.subgroups.map(subgroup => (
                                            <SubgroupCard key={subgroup.id} subgroup={subgroup} />
                                        ))
                                        : <NonCompulsorySubgroupSelector requirementGroup={requirementGroup} />
                                }
                            </Accordion.ItemContent>
                        </Accordion.Item>
                    ))
                }
            </Accordion.Root>
        </div>
    );
}