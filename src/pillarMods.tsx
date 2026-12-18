// import { useState } from "react";
import { nuscMods } from "./data/mods/nuscMods.tsx";
import { card } from "./styles.tsx";
import type { Dispatch, SetStateAction, ReactNode } from "react";
import { ModItem, HandleDragStart } from "./types/mods.ts";
import { pillarMods } from "./data/mods/pillars.ts"

type SelectedMods = {
  cultures: string;
  critique: string;
  data: string;
  digi: string;
  sg: string;
  community: string;
};

type ModPickerProps = {
  label: string;
  category: keyof SelectedMods;
  options: ReactNode[];
  selectedMods: SelectedMods;
  setSelectedMods: Dispatch<SetStateAction<SelectedMods>>;
  handleDragStart: HandleDragStart;
};

// check if the mod is from School of Computing
function soc(mod: string): boolean {
  if (
    mod == "cs" ||
    mod == "bza" ||
    mod == "bais" ||
    mod == "ai" ||
    mod == "is"
  ) {
    return true;
  }
  return false;
}

function ModPicker({label, category, options, selectedMods, setSelectedMods, handleDragStart,}: ModPickerProps) {
  const selected = selectedMods[category];

  return (
    <div>
      <p>{label}</p>

      <select
        value={selected}
        onChange={(e) =>
          setSelectedMods({
            ...selectedMods,
            [category]: e.target.value,
          })
        }
      >
        <option value="">Select a mod</option>
        {options}
      </select>

      {selected && (
        <div>
        <div
          style={card}
          draggable
          onDragStart={() =>
            handleDragStart({ id: category, text: selected }, null)
          }
        >
          {selected}
        </div>
        </div>
      )}
    </div>
  );
}

export function pillars(residence: string, major: string, selectedMods: SelectedMods, setSelectedMods: Dispatch<SetStateAction<SelectedMods>>, handleDragStart: HandleDragStart,) {
  let culturesAndConnections = null;
  let cAndCMods = pillarMods.filter((pillar) => pillar.id == 0);
  if (residence == "nusc") {
    culturesAndConnections = nuscMods
      .filter((item) => item.id == 7)
      .map((item) => item.mods.map((mod) => <option>{mod}</option>));
  } else if (residence == "rvrc") {
    culturesAndConnections = cAndCMods.map((item) =>
      item.rvrc?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else {
    culturesAndConnections = cAndCMods.map((item) =>
      item.standard.map((mod) => <option>{mod}</option>)
    );
  }

  let critiqueAndExpression = null;
  let cAndEMods = pillarMods.filter((pillar) => pillar.id == 1);
  if (residence == "nusc") {
    critiqueAndExpression = nuscMods
      .filter((item) => item.id == 1 || item.id == 0)
      .map((item) => item.mods.map((mod) => <option>{mod}</option>));
  } else if (residence == "rvrc") {
    critiqueAndExpression = cAndEMods.map((item) =>
      item.rvrc?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else {
    critiqueAndExpression = cAndEMods.map((item) =>
      item.standard.map((mod) => <option>{mod}</option>)
    );
  }

  let dataLiteracy = null;
  let dataLMods = pillarMods.filter((pillar) => pillar.id == 2);
  if (major == "bza" || major == "bais") {
    dataLiteracy = dataLMods.map((item) =>
      item.bza?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (residence == "nusc") {
    dataLiteracy = nuscMods
      .filter((item) => item.id == 3)
      .map((item) => item.mods.map((mod) => <option>{mod}</option>));
  } else {
    dataLiteracy = dataLMods.map((item) =>
      item.standard.map((mod) => <option>{mod}</option>)
    );
  }

  let digitalLiteracy = null;
  let digiLMods = pillarMods.filter((pillar) => pillar.id == 3);
  if (residence == "acacia") {
    digitalLiteracy = digiLMods.map((item) =>
      item.acacia?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (major == "cs" || major == "ai") {
    digitalLiteracy = digiLMods.map((item) =>
      item.cs?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (major == "bza") {
    digitalLiteracy = digiLMods.map((item) =>
      item.bza?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (major == "bais") {
    digitalLiteracy = digiLMods.map((item) =>
      item.bais?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (major == "is") {
    digitalLiteracy = digiLMods.map((item) =>
      item.infoSec?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (residence == "nusc") {
    digitalLiteracy = nuscMods
      .filter((item) => item.id == 6)
      .map((item) => item.mods.map((mod) => <option>{mod}</option>));
  } else {
    digitalLiteracy = digiLMods.map((item) =>
      item.standard.map((mod) => <option>{mod}</option>)
    );
  }

  let sgStudies = null;
  let sgSMods = pillarMods.filter((pillar) => pillar.id == 4);
  if (residence == "nusc") {
    sgStudies = nuscMods
      .filter((item) => item.id == 2)
      .map((item) => item.mods.map((mod) => <option>{mod}</option>));
  } else if (residence == "rvrc") {
    sgStudies = sgSMods.map((item) =>
      item.rvrc?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else {
    sgStudies = sgSMods.map((item) =>
      item.standard.map((mod) => <option>{mod}</option>)
    );
  }

  let communityEngagement = null;
  let commEMods = pillarMods.filter((pillar) => pillar.id == 5);
  if (residence == "nusc") {
    communityEngagement = commEMods.map((item) =>
      item.nusc?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (residence == "rvrc") {
    communityEngagement = commEMods.map((item) =>
      item.rvrc?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else if (soc(major)) {
    communityEngagement = commEMods.map((item) =>
      item.soc?.map((mod) => <option>{mod}</option>) ?? []
    );
  } else {
    communityEngagement = commEMods.map((item) =>
      item.standard.map((mod) => <option>{mod}</option>)
    );
  }

  return (
    <>
      <ModPicker
        label="Cultures and Connections"
        category="cultures"
        options={culturesAndConnections}
        selectedMods={selectedMods}
        setSelectedMods={setSelectedMods}
        handleDragStart={handleDragStart}
      />
      <ModPicker
        label="Critique and Expression"
        category="critique"
        options={critiqueAndExpression}
        selectedMods={selectedMods}
        setSelectedMods={setSelectedMods}
        handleDragStart={handleDragStart}
      />
      <ModPicker
        label="Data Literacy"
        category="data"
        options={dataLiteracy}
        selectedMods={selectedMods}
        setSelectedMods={setSelectedMods}
        handleDragStart={handleDragStart}
      />
      <ModPicker
        label="Digital Literacy"
        category="digi"
        options={digitalLiteracy}
        selectedMods={selectedMods}
        setSelectedMods={setSelectedMods}
        handleDragStart={handleDragStart}
      />
      <ModPicker
        label="Singapore Studies"
        category="sg"
        options={sgStudies}
        selectedMods={selectedMods}
        setSelectedMods={setSelectedMods}
        handleDragStart={handleDragStart}
      />
      <ModPicker
        label="Communities and Engagement"
        category="community"
        options={communityEngagement}
        selectedMods={selectedMods}
        setSelectedMods={setSelectedMods}
        handleDragStart={handleDragStart}
      />
    </>
  );
}
