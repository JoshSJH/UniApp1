import { SimpleGrid } from '@chakra-ui/react';

import { GeneralPillarsAndResidenceColumn } from '../components/requirementsPage/GeneralPillarsAndResidenceColumn';
import { DegreeProgrammeColumn } from '../components/requirementsPage/DegreeProgrammeColumn';
import { SecondMajorAndMinorColumn } from '../components/requirementsPage/SecondMajorAndMinorColumn';

export function RequirementsPlanner() {
    return (
        <div className="requirementsPlanner">
            <SimpleGrid columns={3} w="full">
                <GeneralPillarsAndResidenceColumn />
                <DegreeProgrammeColumn />
                <SecondMajorAndMinorColumn />
            </SimpleGrid>
        </div>
    );
}
