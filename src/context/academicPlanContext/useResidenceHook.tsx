import { useState } from 'react';

import { Residence, noResidence } from '../../types/Residence';

export interface ResidenceHookType {
    residence: Residence;
    setResidence: (residence: Residence) => void;
}

export function useResidenceHook(): ResidenceHookType {
    const [ residence, setResidence ] = useState<Residence>(noResidence);

    return { residence, setResidence };
}