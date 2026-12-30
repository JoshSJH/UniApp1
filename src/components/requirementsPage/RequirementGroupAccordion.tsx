import { useState } from 'react';
import { Accordion, Box, Button, Menu, Portal } from '@chakra-ui/react';

import { useAcademicPlanContext } from "../../context/academicPlanContext/AcademicPlanContext";
import { MajorSpecialisationsConfig, RequirementGroup, RequirementSubgroup } from "../../types/AcademicRequirement";
import { canAddToSubgroup, countSelectedInSubgroup } from '../../util/requirementLimits';
import { RequirementSubgroupCard } from './RequirementSubgroupCard';

function SubgroupSelectorButton({ name, subgroups, onSelect }: {
    name: string;
    subgroups: RequirementSubgroup[];
    onSelect: (id: string) => void;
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
    );
}

function SubgroupSelector({ requirementGroup }: { requirementGroup: RequirementGroup }) {
    const { selectedModsHook } = useAcademicPlanContext();

    const [selectedSubgroups, setSelectedSubgroups] = useState<RequirementSubgroup[]>(() =>
        requirementGroup.selectionType === "some"
            ? requirementGroup.subgroups.filter(
                sub => sub.minCount > 0 || countSelectedInSubgroup(selectedModsHook.mods, sub) > 0
            )
            : []
    );

    const onSelect = (id: string) => {
        const sub = requirementGroup.subgroups.find(subgroup => subgroup.id === id);
        if (sub && !selectedSubgroups.some(s => s.id === sub.id)) {
            setSelectedSubgroups(prev => [...prev, sub]);
        }
    };

    const onClose = (id: string) => setSelectedSubgroups(prev => prev.filter(psubs => psubs.id !== id));

    const availableSubgroups = requirementGroup.subgroups.filter(
        sub => !selectedSubgroups.some(s => s.id === sub.id)
    );

    const groupSelectedCount = requirementGroup.subgroups.reduce(
        (sum, sub) => sum + countSelectedInSubgroup(selectedModsHook.mods, sub),
        0
    );

    const canSelectMoreSubgroups = requirementGroup.selectionType === "some"
        ? availableSubgroups.length > 0 && (
            requirementGroup.maxTotalCount === null || groupSelectedCount < requirementGroup.maxTotalCount
        )
        : selectedSubgroups.length < 1;

    return (
        <Box>
            {
                selectedSubgroups.map(sub => (
                    <RequirementSubgroupCard
                        key={sub.id}
                        subgroup={sub}
                        enableClose={requirementGroup.selectionType === "oneOf" || sub.minCount === 0}
                        onClose={onClose}
                        canAddMore={canAddToSubgroup(requirementGroup, sub, selectedModsHook.mods)}
                    />
                ))
            }
            {
                canSelectMoreSubgroups && (
                    <SubgroupSelectorButton
                        name={requirementGroup.name}
                        subgroups={availableSubgroups}
                        onSelect={onSelect}
                    />
                )
            }
        </Box>
    );
}

function SpecialisationSelector({ specialisations, specialisationHook }: {
    specialisations: MajorSpecialisationsConfig;
    specialisationHook: { selectedSpecs: string[]; addSpec: (specId: string) => void; removeSpec: (specId: string) => void };
}) {
    const selectedSpecs = specialisations.options.filter(spec => specialisationHook.selectedSpecs.includes(spec.id));
    const specOptions = specialisations.options.filter(spec => !specialisationHook.selectedSpecs.includes(spec.id));

    return (
        <Box>
            {
                selectedSpecs.map(spec => (
                    <RequirementSubgroupCard key={spec.id} subgroup={spec} onClose={specialisationHook.removeSpec} />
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
    );
}

export function RequirementGroupAccordion({ requirements, specialisations, specialisationHook }: {
    requirements: RequirementGroup[];
    specialisations?: MajorSpecialisationsConfig;
    specialisationHook?: { selectedSpecs: string[]; addSpec: (specId: string) => void; removeSpec: (specId: string) => void };
}) {
    const { selectedModsHook } = useAcademicPlanContext();

    return (
        <div className="requirementGroupAccordion">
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
                                    requirementGroup.selectionType === "all"
                                        && requirementGroup.subgroups.map(subgroup => (
                                            <RequirementSubgroupCard
                                                key={subgroup.id}
                                                subgroup={subgroup}
                                                enableClose={false}
                                                canAddMore={canAddToSubgroup(requirementGroup, subgroup, selectedModsHook.mods)}
                                            />
                                        ))
                                }
                                {
                                    (requirementGroup.selectionType === "oneOf" || requirementGroup.selectionType === "some")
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
