import { Box, SimpleGrid, VStack } from '@chakra-ui/react'

import { MajorColumn } from '../components/requirementsPage/MajorColumn'

export function RequirementsPlanner() {
    return (
        <div className="requirementsPlanner">
            <SimpleGrid columns={3} w="full">
                <MajorColumn />
                <Box>This is for the minors</Box>
                <Box>This is for the residence</Box>
            </SimpleGrid>
        </div>
    )
}