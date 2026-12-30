import { ReactNode, createContext, useContext } from 'react';
import { DegreeProgrammeHookType, useDegreeProgrammeHook } from './useDegreeProgrammeHook';
import { SecondMajorHookType, useSecondMajorHook } from './useSecondMajorHook';
import { MinorHookType, useMinorHook } from './useMinorHook';
import { ResidenceHookType, useResidenceHook } from './useResidenceHook';
import { SelectedModsHookType, useSelectedModsHook } from './useSelectedModsHook';

/**
 * Stores context about the user's academic plan
 * 
 * @interface
 */
interface AcademicPlanContextType {
    // Manages the primary degree programmes that the user is planning to read
    degreeProgrammeHook: DegreeProgrammeHookType;
    // Manages any second majors that the user is planning to read
    secondMajorHook: SecondMajorHookType;
    // Manages the minors that the user is planning to read
    minorHook: MinorHookType;
    // Manages any residences that the user
    residenceHook: ResidenceHookType;
    // Manages the mods that the user has selected
    selectedModsHook: SelectedModsHookType;
}

const AcademicPlanContext = createContext<AcademicPlanContextType | null>(null);

/**
 * Component to wrap the app in the user context provider
 */
export function AcademicPlanContextProvider({ children }: { children: ReactNode }) {
    const degreeProgrammeHook = useDegreeProgrammeHook();
    const secondMajorHook = useSecondMajorHook();
    const minorHook = useMinorHook();
    const residenceHook = useResidenceHook();
    const selectedModsHook = useSelectedModsHook();

    return (
        <AcademicPlanContext.Provider
            value={{ degreeProgrammeHook, secondMajorHook, minorHook, residenceHook, selectedModsHook }}
        >
            {children}
        </AcademicPlanContext.Provider>
    );
}

/**
 * Hook for the app to interact with the user context
 */
export function useAcademicPlanContext() {
    const context = useContext(AcademicPlanContext);
    if (!context) {
        throw Error("user context cannot be accessed");
    }
    return context;
}
