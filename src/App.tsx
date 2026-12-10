import React, { useState } from "react";
import { pillarMods, pillars } from "./pillarMods.tsx";
import { socMods, socCoursesList } from "./socMods.tsx";
import { nuscMods } from "./nuscMods.tsx";
import { Draggable, Droppable } from "./dragAndDrop.tsx";
import {
  container,
  headerStyle,
  majorStyle,
  inputBox,
  columnStyle,
  card,
} from "./styles.tsx";

// header
const MyHeader = () => {
  return <h1 style={headerStyle}>Academic Roadmap</h1>;
};

// Output:
export default function App() {
  const [input, setInput] = useState("");
  const [column, setColumn] = useState("mods");

  const [data, setData] = useState<Record<string, ModItem[]>>({
    y1s1: [], y1s2: [], y2s1: [], y2s2: [], y3s1: [], y3s2: [], y4s1: [], y4s2: [],
  });

  type ModItem = {
    id: number | string;
    text: string;
  };

  type DragItem = {
    item: ModItem;
    fromCol: string | null;
  };

  type HandleDragStart = (
    item: ModItem,
    fromCol: string | null
  ) => void;

  const [dragItem, setDragItem] = useState<DragItem | null>(null);

  const columns1 = [
    { key: "y1s1", title: "Year 1 Sem 1", color: "red" },
    { key: "y2s1", title: "Year 2 Sem 1", color: "red" },
    { key: "y3s1", title: "Year 3 Sem 1", color: "red" },
    { key: "y4s1", title: "Year 4 Sem 1", color: "red" },
  ];

  const columns2 = [
    { key: "y1s2", title: "Year 1 Sem 2", color: "red" },
    { key: "y2s2", title: "Year 2 Sem 2", color: "red" },
    { key: "y3s2", title: "Year 3 Sem 2", color: "red" },
    { key: "y4s2", title: "Year 4 Sem 2", color: "red" },
  ];

  // ADD
  const addInput = () => {
    if (!input) return;

    const newItem = {
      id: Date.now(),
      text: input,
    };

    setData({
      ...data,
      [column]: [...data[column], newItem],
    });

    setInput("");
  };

  // DRAG START
  const handleDragStart = (
    item: ModItem,
    fromCol: string | null
  ): void => {
    setDragItem({ item, fromCol });
  };

  //  DROP
  const handleDrop = (toCol: string) => {
    if (!dragItem) return;

    const { item, fromCol } = dragItem;

    setData((previousData) => {
      const updatedData = {
        ...previousData,
        [toCol]: [...previousData[toCol], item],
      };

      if (fromCol) {
        updatedData[fromCol] = previousData[fromCol].filter(
          (i) => i.id !== item.id
        );
      }

      return updatedData;
    });

    setDragItem(null);
  };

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
  );

  //  DELETE
  const deleteInput = (col: string, id: string | number) => {
    const updated = data[col].filter((i) => i.id !== id);
    setData({ ...data, [col]: updated });
  };

  // manage pillar requirements
  const [selectedResidence, setSelectedResidence] = useState("none");

  // manage major requirements
  const [selectedMajor, setSelectedMajor] = useState("cs");

  // main return
  return (
    <>
      <div style={container}>
        <div className="header">{MyHeader()}</div>
        <h3>
          <label style={majorStyle}>
            {"Major: "}
            <select
              value={selectedMajor}
              onChange={(e) => setSelectedMajor(e.target.value)}
            >
              <option value="cs">Computer Science</option>
              <option value="bza">Business Analytics</option>
              <option value="bais">
                Business Artificial Intelligence Systems
              </option>
              <option value="ai">Artificial Intelligence</option>
              <option value="is">Information Security</option>
            </select>
          </label>
        </h3>
        <p>
          <label style={majorStyle}>
            {"Residence: "}
            <select
              value={selectedResidence}
              onChange={(e) => setSelectedResidence(e.target.value)}
            >
              <option value="none">None</option>
              <option value="nusc">NUS College</option>
              <option value="rvrc">Ridge View Residential College</option>
              <option value="acacia">Acacia College</option>
            </select>
          </label>
        </p>
        <div style={{ display: "flex" } /* sem 1 boxes*/}> 
          {columns1.map((col) => (
            <div
              key={col.key}
              style={columnStyle}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(col.key)}
            >
              <div style={{ background: col.color, padding: "10px" }}>
                <h4>
                  {col.title} ({data[col.key].length * 4}) 
                </h4>
              </div>

              {data[col.key].map((item) => {
                console.log("col.key.toUpperCase()", col.key, ":", item);

                return (
                  <div
                    key={item.id}
                    style={card}
                    draggable
                    onDragStart={() => handleDragStart(item, col.key)}
                  >
                    {item.text}
                    <span
                      onClick={() => deleteInput(col.key, item.id)}
                      style={{ cursor: "pointer" }}
                    >
                      ❌
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div style={{ display: "flex" } /* sem 2 boxes*/}> 
          {columns2.map((col) => (
            <div
              key={col.key}
              style={columnStyle}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(col.key)}
            >
              <div style={{ background: col.color, padding: "10px" }}>
                <h4>
                  {col.title} ({data[col.key].length * 4})
                </h4>
              </div>

              {data[col.key].map((item) => {
                console.log("col.key.toUpperCase()", col.key, ":", item);

                return (
                  <div
                    key={item.id}
                    style={card}
                    draggable
                    onDragStart={() => handleDragStart(item, col.key)}
                  >
                    {item.text}
                    <span
                      onClick={() => deleteInput(col.key, item.id)}
                      style={{ cursor: "pointer" }}
                    >
                      ❌
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <label style={majorStyle}>Pillar Mods:</label>
        {pillars(
          selectedResidence,
          selectedMajor,
          selectedMods,
          setSelectedMods,
          handleDragStart
        )}
        <p></p>
        <label style={majorStyle}>Major-Specific Mods:</label>
        <p>{socCoursesList(selectedMajor, selectedResidence, handleDragStart)}</p>
      </div>
    </>
  );
}
