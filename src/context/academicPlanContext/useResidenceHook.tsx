import { useState } from 'react';

export interface ResidenceHookType {
    residence: string;
    setResidence: (residence: string) => void;
}

export function useResidenceHook(): ResidenceHookType {
    const [ residence, setResidence ] = useState<string>("none");

    return { residence, setResidence };
}