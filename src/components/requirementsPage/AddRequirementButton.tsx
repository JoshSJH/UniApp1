import { Button, Menu, Portal } from '@chakra-ui/react';
import { LuChevronRight } from 'react-icons/lu';
import { RequirementType, RequirementOptionNode } from '../../types/AcademicRequirement';

function RecurseDropdownProps({ dropdownProps, onAddRequirement }: {
    dropdownProps: RequirementOptionNode[],
    onAddRequirement: (prop: RequirementOptionNode) => void
}) {
    return (
        <Portal>
            <Menu.Positioner>
                <Menu.Content>
                {
                    dropdownProps.map(prop => {
                        if (prop.subtypes.length == 0) {
                            return (
                                <Menu.Item value={prop.code} onClick={() => onAddRequirement(prop)}>
                                    {prop.name}
                                </Menu.Item>
                            )
                        } 
                        return (
                            <Menu.Root>
                                <Menu.TriggerItem>
                                    {prop.name} <LuChevronRight />
                                </Menu.TriggerItem>
                                <RecurseDropdownProps dropdownProps={prop.subtypes} onAddRequirement={onAddRequirement}/>
                            </Menu.Root>
                        )
                    })
                }
            </Menu.Content>
            </Menu.Positioner>
        </Portal>
    )
}

export function AddRequirementButton({ requirementType, dropdownProps, onAddRequirement }: {
     requirementType: RequirementType, 
     dropdownProps: RequirementOptionNode[],
     onAddRequirement: (value: RequirementOptionNode) => void
}) {
    return (
        <div className="addRequirementButton">
            <Menu.Root>
                <Menu.Trigger asChild>
                    <Button variant="outline">Add {requirementType}</Button>
                </Menu.Trigger>
                <RecurseDropdownProps dropdownProps={dropdownProps} onAddRequirement={onAddRequirement}/>
            </Menu.Root>
        </div>
    )
}