import React, { useState } from "react";
import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react";

export function Draggable({ id }: { id: string }) {
  const { ref } = useDraggable({ id });

  return (
    <button ref={ref} className="btn">
      {id}
    </button>
  );
}

export function Droppable({
  id,
  children,
}: {
  id: string,
  children?: React.ReactNode,
}) {
  const { ref, isDropTarget } = useDroppable({ id });

  return (
    <div ref={ref} className={isDropTarget ? "droppable active" : "droppable"}>
      {children}
    </div>
  );
}
