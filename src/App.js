import React, { useState } from "react";
import { pillarMods, pillars } from "./pillarMods.js";
import { socMods, socCoursesList } from "./socMods.js";
import { nuscMods } from "./nuscMods.js";
import { Draggable, Droppable } from "./dragAndDrop.js";
import {
  container,
  headerStyle,
  majorStyle,
  inputBox,
  columnStyle,
  card,
} from "./styles.js";

// header
const MyHeader = () => {
  return <h1 style={headerStyle}>Academic Roadmap</h1>;
};

// Output:
export default function App() {
  const [input, setInput] = useState("");
  const [column, setColumn] = useState("mods");

  const [data, setData] = useState({
    y1s1: [],
    y2s1: [],
    y3s1: [],
    y4s1: [],
  });

  const [dragItem, setDragItem] = useState(null);

  const columns = [
    { key: "y1s1", title: "Year 1 Sem 1", color: "red" },
    { key: "y2s1", title: "Year 2 Sem 1", color: "red" },
    { key: "y3s1", title: "Year 3 Sem 1", color: "red" },
    { key: "y4s1", title: "Year 4 Sem 1", color: "red" },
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
  const handleDragStart = (item, fromCol) => {
    setDragItem({ item, fromCol });
  };

  //  DROP
  const handleDrop = (toCol) => {
    if (!dragItem) return;

    const { item, fromCol } = dragItem;
    console.log("toCol dragItem ", "item ", item + " " + "fromCol ", fromCol);

    if (fromCol === toCol) {
      setDragItem(null);
      return;
    }
    const source = data[fromCol].filter((i) => i.id !== item.id);
    const target = [...data[toCol], item];
    setData({
      ...data,
      [fromCol]: source,
      [toCol]: target,
    });
    setDragItem(null);
  };

  //  DELETE
  const deleteInput = (col, id) => {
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
        </p>
        <div style={{ display: "flex" }}>
          {columns.map((col) => (
            <div
              key={col.key}
              style={columnStyle}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(col.key)}
            >
              <div style={{ background: col.color, padding: "10px" }}>
                <h4>
                  {col.title} ({data[col.key].length})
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
        <p>{pillars(selectedResidence, selectedMajor)}</p>
        <label style={majorStyle}>Major-Specific Mods:</label>
        <p>{socCoursesList(selectedMajor, selectedResidence)}</p>
      </div>
    </>
  );
}
