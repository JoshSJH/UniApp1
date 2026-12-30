// import { pillars } from "./pillarMods.tsx";
// import { socCoursesList } from "./socMods.tsx";
// import { container, headerStyle, majorStyle } from "./styles.tsx";
// import { ModItem, HandleDragStart } from "./types/mods.ts";
// import { RoadmapSetup } from "./components/roadmap.tsx";
// import type { ColumnKey } from "./components/roadmap.tsx";
// import { useRoadmap } from "./hooks/roadMap.tsx";
// import ModList from "./components/ModList.tsx";

import { Tabs } from "@chakra-ui/react"
import { headerStyle } from "./styles.tsx";
import { RequirementsPlanner } from "./pages/RequirementsPlanner.tsx";
import { RoadmapPlanner } from "./pages/RoadmapPlanner.tsx";


// header
const MyHeader = () => {
  return <h1 style={headerStyle}>Academic Roadmap</h1>;
};

// Output:
// export default function App() {
//   const usageItem = useRoadmap();

//   const handleModDragStart: HandleDragStart = (item: ModItem, fromCol: string | null) => {
//     usageItem.setDragItem({ item, fromCol: fromCol as ColumnKey | null });
//   }

//   const handleDragStart = (
//     item: ModItem,
//     fromCol: ColumnKey | null
//   ): void => {
//     usageItem.setDragItem({ item, fromCol });
//   };

//   //  DROP
//   const handleDrop = (toCol: ColumnKey) => {
//     if (!usageItem.dragItem) return;

//     const { item, fromCol } = usageItem.dragItem;

//     usageItem.setData((previousData) => {
//       const updatedData = {
//         ...previousData,
//         [toCol]: [...previousData[toCol], item],
//       };

//       if (fromCol) {
//         updatedData[fromCol] = previousData[fromCol].filter(
//           (i) => i.id !== item.id
//         );
//       }

//       return updatedData;
//     });

//     usageItem.setDragItem(null);
//   };

//   //  DELETE
//   const deleteInput = (col: ColumnKey, id: string | number) => {
//     const updated = usageItem.data[col].filter((i) => i.id !== id);
//     usageItem.setData({ ...usageItem.data, [col]: updated });
//   };

//   // main return
//   return (
//     <>
//       <div style={container}>
//         <div className="header">{MyHeader()}</div>
//         <h3>
//           <label style={majorStyle}>
//             {"Major: "}
//             <select
//               value={usageItem.selectedMajor}
//               onChange={(e) => usageItem.setSelectedMajor(e.target.value)}
//             >
//               <option value="cs">Computer Science</option>
//               <option value="bza">Business Analytics</option>
//               <option value="bais">
//                 Business Artificial Intelligence Systems
//               </option>
//               <option value="ai">Artificial Intelligence</option>
//               <option value="is">Information Security</option>
//             </select>
//           </label>
//         </h3>
//         <p>
//           <label style={majorStyle}>
//             {"Residence: "}
//             <select
//               value={usageItem.selectedResidence}
//               onChange={(e) => usageItem.setSelectedResidence(e.target.value)}
//             >
//               <option value="none">None</option>
//               <option value="nusc">NUS College</option>
//               <option value="rvrc">Ridge View Residential College</option>
//               <option value="acacia">Acacia College</option>
//             </select>
//           </label>
//         </p>
//         {/* roadmap start */}
//         <RoadmapSetup
//           data={usageItem.data}
//           handleDragStart={handleDragStart}
//           handleDrop={handleDrop}
//           deleteInput={deleteInput}
//         />
//         {/* roadmap end */}
//         <label style={majorStyle}>Pillar Mods:</label>
//         {pillars(
//           usageItem.selectedResidence,
//           usageItem.selectedMajor,
//           usageItem.selectedMods,
//           usageItem.setSelectedMods,
//           handleModDragStart
//         )}
//         <p></p>
//         <label style={majorStyle}>Major-Specific Mods:</label>
//         <p>{socCoursesList(usageItem.selectedMajor, usageItem.selectedResidence, handleModDragStart)}</p>
//       </div>
//       <ModList major={usageItem.selectedMajor} />
//     </>
//   );
// }

export default function App() {
    return (
        <div className="App">
            {/* for now, will change later*/}
            <div className="header">{MyHeader()}</div>
            <Tabs.Root defaultValue="plan">
                <Tabs.List>
                    <Tabs.Trigger value="plan">Academic Plan Requirements</Tabs.Trigger>
                    <Tabs.Trigger value="roadmap">Academic Roadmap</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="plan">
                    <RequirementsPlanner />
                </Tabs.Content>
                <Tabs.Content value="roadmap">
                    <RoadmapPlanner />
                </Tabs.Content>
            </Tabs.Root>
        </div>
    )
}