import { Box, SimpleGrid } from '@chakra-ui/react'

import { MajorColumn } from '../components/requirementsPage/MajorColumn'
import { GeneralPillarsAndResidenceColumn } from '../components/requirementsPage/GeneralPillarsAndResidenceColumn'

export function RequirementsPlanner() {
    return (
        <div className="requirementsPlanner">
            <SimpleGrid columns={3} w="full">
                <MajorColumn />
                <Box>This is for the minors</Box>
                <GeneralPillarsAndResidenceColumn />
            </SimpleGrid>
        </div>
    )
}