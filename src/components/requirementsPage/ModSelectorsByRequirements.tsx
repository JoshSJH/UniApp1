import { useState } from 'react';
import { Accordion, Box, Button, Card, CloseButton, Menu, Popover, Portal, ScrollArea } from '@chakra-ui/react';

import { ModCard } from '../ModCard';
import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { SelectedModsHookType } from "../../context/academicPlanContext/useSelectedModsHook";
import { MajorSpecialisationsConfig, RequirementGroup, RequirementSubgroup } from "../../types/AcademicRequirement";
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
                                                <Popover.CloseTrigger asChild>
                                                    <ModCard 
                                                        mod={mod} 
                                                        enableClose={false}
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
    )
}

function SubgroupCard({ subgroup, enableClose = true, onClose = () => {} }: { 
    subgroup: RequirementSubgroup, 
    enableClose?: boolean
    onClose?: (id: string) => void 
}) {
    const { selectedModsHook } = useAcademicPlanContext();
    const existingMods = selectedModsHook.mods.filter(mod => mod.requirementId === subgroup.id);

    return (
        <Card.Root m={1}>
            <Card.Header>
                <Card.Title>{subgroup.name}</Card.Title>
                {
                    enableClose && <CloseButton
                        position="absolute"
                        top="2"
                        insetEnd="2"
                        size="sm"
                        onClick={() => onClose(subgroup.id)}
                    />
                }
            </Card.Header>
            <Card.Body>
                { existingMods.map(mod => (<ModCard mod={mod} enableClose={!subgroup.isCompulsory}/>)) }
                {
                    (existingMods.length < subgroup.maxCount) && (
                        <ModSelectorByRequirementButton subgroup={subgroup} selectedModsHook={selectedModsHook} />
                    )
                }
            </Card.Body>
        </Card.Root>
    );
}

function SubgroupSelectorButton({ name, subgroups, onSelect }: {
    name: string,
    subgroups: RequirementSubgroup[],
    onSelect: (id: string) => void 
}) {
    return (
        <Menu.Root positioning={{ placement: "bottom-start" }}>
            <Menu.Trigger asChild>
                <Button variant="outline">Add {name}</Button>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content>
                        {subgroups.map(sub => (
                            <Menu.Item key={sub.id} value={sub.id} onClick={() => onSelect(sub.id)}>
                                {sub.name}
                            </Menu.Item>
                        ))}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    )
}

function SubgroupSelector({ requirementGroup }: { requirementGroup: RequirementGroup }) {
    const [selectedSubgroups, setSelectedSubgroups] = useState<RequirementSubgroup[]>([]);

    const onSelect = (id: string) => {
        const sub = requirementGroup.subgroups.find(subgroup => subgroup.id === id);
        if (sub) setSelectedSubgroups(prev => [...prev, sub]);
    }

    const onClose = (id: string) => setSelectedSubgroups(prev => prev.filter(psubs => psubs.id !== id));

    return (
        <Box>
            {
                selectedSubgroups.map(sub => (
                    <SubgroupCard 
                        key={sub.id} 
                        subgroup={sub} 
                        enableClose={requirementGroup.selectionType === "oneOf"}
                        onClose={onClose} 
                    />
                ))
            }
            {
                (selectedSubgroups.length < 1) && (
                    <SubgroupSelectorButton 
                        name={requirementGroup.name} 
                        subgroups={requirementGroup.subgroups}
                        onSelect={onSelect}
                    />
                )
            }
        </Box>
    );
}

function SpecialisationSelector({ specialisations, specialisationHook }: {
    specialisations: MajorSpecialisationsConfig,
    specialisationHook: { selectedSpecs: string[], addSpec: (specId: string) => void, removeSpec: (specId: string) => void }
}) {
    const selectedSpecs = specialisations.options.filter(spec => specialisationHook.selectedSpecs.includes(spec.id));
    const specOptions = specialisations.options.filter(spec => !specialisationHook.selectedSpecs.includes(spec.id));

    return (
        <Box>
            {
                selectedSpecs.map(spec => (
                    <SubgroupCard key={spec.id} subgroup={spec} onClose={specialisationHook.removeSpec} />
                ))
            }
            {
                (selectedSpecs.length < specialisations.maxCount) && (
                    <SubgroupSelectorButton 
                        name="specialisation"
                        subgroups={specOptions}
                        onSelect={specialisationHook.addSpec}
                    />
                )
            }
        </Box>
    )
}

export function ModSelectorsByRequirements({ requirements, specialisations, specialisationHook }: { 
    requirements: RequirementGroup[], 
    specialisations?: MajorSpecialisationsConfig,
    specialisationHook?: { selectedSpecs: string[], addSpec: (specId: string) => void, removeSpec: (specId: string) => void}
}) {
    return (
        <div className="modSelectorsByRequirements">
            <Accordion.Root collapsible>
                {
                    requirements.map(requirementGroup => (
                        <Accordion.Item key={requirementGroup.id} value={requirementGroup.id}>
                            <Accordion.ItemTrigger>
                                {requirementGroup.name}
                                <Accordion.ItemIndicator />
                            </Accordion.ItemTrigger>
                            <Accordion.ItemContent>
                                {
                                    requirementGroup.selectionType == "all"
                                        && requirementGroup.subgroups.map(subgroup => (
                                            <SubgroupCard 
                                                key={subgroup.id} 
                                                subgroup={subgroup} 
                                                enableClose={false}
                                            />
                                        ))
                                }
                                {
                                    requirementGroup.selectionType == "oneOf"
                                        && <SubgroupSelector requirementGroup={requirementGroup} />
                                }
                            </Accordion.ItemContent>
                        </Accordion.Item>
                    ))
                }   
                {
                    specialisations && specialisationHook && (
                        <Accordion.Item key="specialisations" value="specialisations">
                            <Accordion.ItemTrigger>
                                Specialisations
                                <Accordion.ItemIndicator />
                            </Accordion.ItemTrigger>
                            <Accordion.ItemContent>
                                <SpecialisationSelector specialisations={specialisations} specialisationHook={specialisationHook} />
                            </Accordion.ItemContent>
                        </Accordion.Item>
                    )
                }
            </Accordion.Root>
        </div>
    );
}