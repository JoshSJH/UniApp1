import { useState } from "react";
import { ModItem, HandleDragStart } from "../types/mods.ts";
import { columnStyle, card } from "../styles.tsx";

export type ColumnKey =
    | "y1s1"
    | "y1s2"
    | "y2s1"
    | "y2s2"
    | "y3s1"
    | "y3s2"
    | "y4s1"
    | "y4s2";

type RoadmapProps = {
  data: Record<ColumnKey, ModItem[]>;
  handleDragStart: HandleDragStart;
  handleDrop: (toCol: ColumnKey) => void;
  deleteInput: (
    col: ColumnKey,
    id: string | number
  ) => void;
};

const columns1: { key: ColumnKey; title: string; color: string }[] = [
  { key: "y1s1", title: "Year 1 Sem 1", color: "red" },
  { key: "y2s1", title: "Year 2 Sem 1", color: "red" },
  { key: "y3s1", title: "Year 3 Sem 1", color: "red" },
  { key: "y4s1", title: "Year 4 Sem 1", color: "red" },
];

const columns2: { key: ColumnKey; title: string; color: string }[] = [
  { key: "y1s2", title: "Year 1 Sem 2", color: "red" },
  { key: "y2s2", title: "Year 2 Sem 2", color: "red" },
  { key: "y3s2", title: "Year 3 Sem 2", color: "red" },
  { key: "y4s2", title: "Year 4 Sem 2", color: "red" },
];

export function RoadmapSetup({data, handleDragStart, handleDrop, deleteInput}: RoadmapProps) {
    return (
    <div>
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
    </div>
    )
}