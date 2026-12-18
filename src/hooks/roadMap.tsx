import { useState } from "react";
import { DragItem, ColumnKey, ModItem } from "../types/mods.ts";

export function useRoadmap() {
    const [dragItem, setDragItem] = useState<DragItem | null>(null); // 1st

    const [data, setData] = useState<Record<ColumnKey, ModItem[]>>({
        y1s1: [], y1s2: [], y2s1: [], y2s2: [], y3s1: [], y3s2: [], y4s1: [], y4s2: [],
    }); // 2nd

    // manage pillar requirements
    const [selectedResidence, setSelectedResidence] = useState("none"); // 3rd

    // manage major requirements
    const [selectedMajor, setSelectedMajor] = useState("cs"); // 4th

    // handle movable mods
    const [selectedMods, setSelectedMods] = useState(
        {
        cultures: "",
        critique: "",
        data: "",
        digi: "",
        sg: "",
        community: "",
        }
    ); // 5th

    return { 
        dragItem, setDragItem, 
        data, setData, 
        selectedResidence, setSelectedResidence, 
        selectedMajor, setSelectedMajor, 
        selectedMods, setSelectedMods };
}