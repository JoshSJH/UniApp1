import { ReactNode, createContext, useContext } from 'react';
import { MajorHookType, useMajorHook } from './useMajorHook';
import { MinorHookType, useMinorHook } from './useMinorHook';
import { ResidenceHookType, useResidenceHook } from './useResidenceHook';
import { SelectedModsHookType, useSelectedModsHook } from './useSelectedModsHook';

/**
 * Stores context about the user's academic plan
 * 
 * @interface
 */
interface AcademicPlanContextType {
    // Manages the majors that the user is planning to read
    majorHook: MajorHookType| null;
    // Manages the minors that the user is planning to read
    minorHook: MinorHookType | null;
    // Manages any residences that the user
    residenceHook: ResidenceHookType | null;
    // Manages the mods that the user has selected
    selectedModsHook: SelectedModsHookType | null;
}

const AcademicPlanContext = createContext<AcademicPlanContextType>({
    majorHook: null,
    minorHook: null,
    residenceHook: null,
    selectedModsHook: null
});

/**
 * Component to wrap the app in the user context provider
 */
export function AcademicPlanContextProvider({ children }: { children: ReactNode }) {
    const majorHook = useMajorHook();
    const minorHook = useMinorHook();
    const residenceHook = useResidenceHook();
    const selectedModsHook = useSelectedModsHook();
    
    return (
        <AcademicPlanContext.Provider value={{ majorHook, minorHook, residenceHook, selectedModsHook }}>
            {children}
        </AcademicPlanContext.Provider>
    )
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