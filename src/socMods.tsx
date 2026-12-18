import { useState } from "react";
import { nuscMods } from "./data/mods/nuscMods.tsx";
import { card } from "./styles.tsx";
import type { Dispatch, SetStateAction, ReactNode } from "react";
import { ModItem, HandleDragStart } from "./types/mods.ts";
import { socMods } from "./data/mods/soc.ts"

type SelectedCommonMods = {
  inter1: string;
  inter2: string;
  cross: string;
};

type CommonCurriculumProps = {
  residence: string;
  handleDragStart: HandleDragStart;
  selectedCommonMods: SelectedCommonMods;
  setSelectedCommonMods: Dispatch<SetStateAction<SelectedCommonMods>>;
};

// Styling the mod cards
function modCard(mod: string, handleDragStart: HandleDragStart) {
  return ( 
  <div> 
    <li
      style={card}
      draggable
      onDragStart={() =>
          handleDragStart(
          { id: mod, text: mod },
          null
        )
      }
    >
      {mod}
    </li>
  </div>);
}

// Shared common curriculum mods
function commonCurriculum({ residence, handleDragStart, selectedCommonMods, setSelectedCommonMods }: CommonCurriculumProps) {
  const commonMods = socMods.filter((cs) => cs.id == 0);
  let id = commonMods.flatMap((cs) =>
    cs.interDisc?.map((mod) => <option>{mod}</option>) ?? []
  );
  let crossDiscMods: ReactNode[] = commonMods.flatMap((cs) =>
    cs.crossDisc?.map((mod) => <option>{mod}</option>) ?? []
  );
  if (residence == "nusc") {
    id = nuscMods
      .filter((item) => item.id == 7 || item.id == 8 || item.id == 10)
      .flatMap((item) => item.mods.map((mod) => <option>{mod}</option>));
    crossDiscMods = [<option>{"NSS2001% Science and Society"}</option>];
  }
  return (
    <>
      <h4>Common Curriculum Mods</h4>
      <p>Computing Ethics: {commonMods.map((cs) => cs.ethics ? modCard(cs.ethics, handleDragStart) : null)}</p>
      <p>
        Interdisciplinary Mod 1: 
        <select
          value={selectedCommonMods.inter1}
          onChange={(e) =>
            setSelectedCommonMods({
              ...selectedCommonMods,
              inter1: e.target.value,
            })
          }
        >
          <option value="">Select a mod</option>
          {id}
        </select>

        {selectedCommonMods.inter1 && modCard(selectedCommonMods.inter1, handleDragStart)}
      </p>
      <p>
        Interdisciplinary Mod 2:
        <select
          value={selectedCommonMods.inter2}
          onChange={(e) =>
            setSelectedCommonMods({
              ...selectedCommonMods,
              inter2: e.target.value,
            })
          }
        >
          <option value="">Select a mod</option>
          {id}
        </select>

        {selectedCommonMods.inter2 && modCard(selectedCommonMods.inter2, handleDragStart)}
      </p>
      <p>
        Crossdisciplinary Mod: 
        <select
          value={selectedCommonMods.cross}
          onChange={(e) =>
            setSelectedCommonMods({
              ...selectedCommonMods,
              cross: e.target.value,
            })
          }
        >
          <option value="">Select a mod</option>
          {crossDiscMods}
        </select>

        {selectedCommonMods.cross && modCard(selectedCommonMods.cross, handleDragStart)}
      </p>
    </>
  );
}

export function socCoursesList(major: string, residence: string, handleDragStart: HandleDragStart) {
  const [selectedSpec, setSelectedSpec] = useState<string>("");
  const [selectedInternship, setSelectedInternship] = useState<string>("");
  const [selectedCommonMods, setSelectedCommonMods] = useState({
    inter1: "",
    inter2: "",
    cross: "",
  });
  let majorID = -1;
  if (!major) {
    return;
  }
  // Computer Science Major
  if (major == "cs") {
    majorID = 1;
    const csModList = socMods.filter((majors) => majors.id == majorID);
    const foundationMods = csModList.map((cs) =>
      cs.foundation?.map((mod) => modCard(mod, handleDragStart)) ?? []
    );
    const mathMods = csModList.map((cs) =>
      cs.math?.map((mod) => modCard(mod, handleDragStart)) ?? []
    );
    // generate list of Internship Mods (either 3 or 6 month duration)
    const internMods = () => {
      if (!selectedInternship || !csModList) {
        return;
      }
      let internList = null;
      let units = 0;
      if (selectedInternship == "sixMths") {
        internList = csModList.map((items) => items.sixMthIndustryEx);
        units = 12;
      }
      if (selectedInternship == "threeMths") {
        internList = csModList.map((items) => items.threeMthIndustryEx);
        units = 6;
      }
      return (
        <section>
          <h4>{"Internship-based mods (" + units + " units each):"}</h4>
          <ul>{internList?.map((mods) => mods?.map((mod) => modCard(mod, handleDragStart)))}</ul>
        </section>
      );
    };
    // generate list of Primary and Elective mods based on the focus area
    const electives = () => {
      if (!selectedSpec || !csModList) {
        return (
          <section>
            <p>{"Select an elective"}</p>
          </section>
        );
      }
      let specList = null;
      if (selectedSpec == "algo") {
        specList = csModList.map((items) => items.algoAndTheory);
      }
      if (selectedSpec == "ai") {
        specList = csModList.map((items) => items.ai);
      }
      if (selectedSpec == "games") {
        specList = csModList.map((items) => items.compGames);
      }
      if (selectedSpec == "sec") {
        specList = csModList.map((items) => items.compSec);
      }
      if (selectedSpec == "data") {
        specList = csModList.map((items) => items.database);
      }
      if (selectedSpec == "human") {
        specList = csModList.map((items) => items.humanComp);
      }
      if (selectedSpec == "media") {
        specList = csModList.map((items) => items.multimedia);
      }
      if (selectedSpec == "net") {
        specList = csModList.map((items) => items.networking);
      }
      if (selectedSpec == "parallel") {
        specList = csModList.map((items) => items.parallel);
      }
      if (selectedSpec == "lang") {
        specList = csModList.map((items) => items.progLang);
      }
      if (selectedSpec == "swe") {
        specList = csModList.map((items) => items.swe);
      }
      let priList = null;
      let elecList = null;
      if (specList) {
        priList = specList.map((mods) =>
          mods?.map((sub) => sub.primary.map((mod) => modCard(mod, handleDragStart)))
        );
        elecList = specList.map((mods) =>
          mods?.map((sub) => sub.elective.map((mod) => modCard(mod, handleDragStart)))
        );
      }
      return (
        <section>
          <p>{"Primaries: "}</p>
          <ul>{priList}</ul>
          <p>{"Electives: "}</p>
          <ul>{elecList}</ul>
          <p>Other Electives</p>
          <ul>
            {csModList?.map((items) =>
              items.otherElecs?.map((mod) => modCard(mod, handleDragStart))
            )}
          </ul>
        </section>
      );
    };
    return (
      <section>
        <p>{commonCurriculum({residence, handleDragStart, selectedCommonMods, setSelectedCommonMods})}</p>
        <h4>Foundation mods</h4>
        <ul>{foundationMods}</ul>
        <h4>Math mods</h4>
        <ul>{mathMods}</ul>
        <p>
          <label>
            {"Internship duration: "}
            <select
              value={selectedInternship}
              onChange={(e) => setSelectedInternship(e.target.value)}
            >
              <option value="sixMths">6</option>
              <option value="threeMths">3</option>
            </select>
            <p>{internMods()}</p>
          </label>
        </p>
        <p>
          <label>
            <h4>
              {"Specialisation: "}
              <select
                value={selectedSpec}
                onChange={(e) => setSelectedSpec(e.target.value)}
              >
                <option value="algo">Algorithms & Theory</option>
                <option value="ai">Artificial Intelligence</option>
                <option value="games">Computer Graphics and Games</option>
                <option value="sec">Computer Security</option>
                <option value="data">Database Systems</option>
                <option value="human">Human-Computer Interaction</option>
                <option value="media">Multimedia Information Retrieval</option>
                <option value="net">Networking and Distributed Systems</option>
                <option value="parallel">Parallel Computing</option>
                <option value="lang">Programming Languages</option>
                <option value="swe">Software Engineering</option>
              </select>
            </h4>
            <p>{electives()}</p>
          </label>
        </p>
      </section>
    );
  } else if (major == "bza") {
    majorID = 2;
    const bzaModList = socMods.filter((majors) => majors.id == majorID);
    const foundationMods = bzaModList.map((bza) =>
      bza?.foundation?.map((mod) => modCard(mod, handleDragStart)) ?? []
    );
    const mathMods = bzaModList.map((bza) =>
      bza?.math?.map((mod) => modCard(mod, handleDragStart)) ?? []
    );
    const electives = () => {
      return (
        <>
          <p>{"Business Applications: "}</p>
          <section>
            <ul>
              {bzaModList.map((bza) => bza?.bizApp?.map((mod) => modCard(mod, handleDragStart)))}
            </ul>
          </section>
          <p>{"Analytics Methods: "}</p>
          <section>
            <ul>
              {bzaModList.map((bza) =>
                bza.analyticsMethods?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
          <p>{"Technology Implementation: "}</p>
          <section>
            <ul>
              {bzaModList.map((bza) =>
                bza.techImplementation?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
        </>
      );
    };
    const specs = () => {
      if (!selectedSpec || !bzaModList) {
        return;
      }
      let specList = null;
      if (selectedSpec == "finAnalytics") {
        specList = bzaModList.map((bza) => bza.finAnalytics);
      }
      if (selectedSpec == "mlAnalytics") {
        specList = bzaModList.map((bza) => bza.mlAnalytics);
      }
      if (selectedSpec == "marketAnalytics") {
        specList = bzaModList.map((bza) => bza.marketAnalytics);
      }
      return (
        <section>
          <ul>
            {!specList
              ? specList
              : specList.map((mods) => mods?.map((mod) => modCard(mod, handleDragStart)))}
          </ul>
        </section>
      );
    };
    // generate list of Internship Mods (either 3 or 6 month duration)
    const internMods = () => {
      if (!selectedInternship || !bzaModList) {
        return;
      }
      let internList = null;
      let units = 0;
      if (selectedInternship == "sixMths") {
        internList = bzaModList.map((items) => items.sixMthIndustryEx);
        units = 12;
      }
      if (selectedInternship == "threeMths") {
        internList = bzaModList.map((items) => items.threeMthIndustryEx);
        units = 6;
      }
      return (
        <section>
          <h4>{"Internship-based mods (" + units + " units each):"}</h4>
          <ul>{internList?.map((mods) => mods?.map((mod) => modCard(mod, handleDragStart)))}</ul>
        </section>
      );
    };
    return (
      <section>
        <p>{commonCurriculum({ residence, handleDragStart, selectedCommonMods, setSelectedCommonMods })}</p>
        <h4>Foundation mods</h4>
        <ul>{foundationMods}</ul>
        <h4>Math mods</h4>
        <ul>{mathMods}</ul>
        <p>
          <label>
            {"Internship duration: "}
            <select
              value={selectedInternship}
              onChange={(e) => setSelectedInternship(e.target.value)}
            >
              <option value="sixMths">6</option>
              <option value="threeMths">3</option>
            </select>
            <p>{internMods()}</p>
          </label>
        </p>
        <h4>
          {
            "Electives (complete 5, at least 3 courses at level 4000, at least 3 BT-coded): "
          }
        </h4>
        <p>{electives()}</p>
        <p>
          <label>
            <h4>
              {"Specialisation: "}
              <select
                value={selectedSpec}
                onChange={(e) => setSelectedSpec(e.target.value)}
              >
                <option value="finAnalytics">Financial Analytics</option>
                <option value="mlAnalytics">
                  Machine Learning-based Analytics
                </option>
                <option value="marketAnalytics">Marketing Analytics</option>
              </select>
            </h4>
            <p>Complete any 5 courses below:</p>
            <p>{specs()}</p>
          </label>
        </p>
      </section>
    );
  } else if (major == "bais") {
    majorID = 3;
    const baisModList = socMods.filter((majors) => majors.id == majorID);
    const foundationMods = baisModList.map((bais) =>
      bais.foundation?.map((mod) => modCard(mod, handleDragStart)) ?? []
    );
    const mathMods = baisModList.map((bais) =>
      bais.math?.map((mod) => modCard(mod, handleDragStart)) ?? []
    );
    // generate list of Internship Mods (either 3 or 6 month duration)
    const internMods = () => {
      if (!selectedInternship || !baisModList) {
        return;
      }
      let internList = null;
      let units = 0;
      if (selectedInternship == "sixMths") {
        internList = baisModList.map((items) => items.sixMthIndustryEx);
        units = 12;
      }
      if (selectedInternship == "threeMths") {
        internList = baisModList.map((items) => items.threeMthIndustryEx);
        units = 6;
      }
      return (
        <section>
          <h4>{"Internship-based mods (" + units + " units each):"}</h4>
          <ul>{internList?.map((mods) => mods?.map((mod) => modCard(mod, handleDragStart)))}</ul>
        </section>
      );
    };
    const electives = () => {
      return (
        <>
          <p>{"Digital Business: "}</p>
          <section>
            <ul>
              {baisModList.map((bais) =>
                bais.digitalBiz?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
          <p>{"Financial Technology: "}</p>
          <section>
            <ul>
              {baisModList.map((bais) =>
                bais.finTech?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
          <p>{"IT Solutioning: "}</p>
          <section>
            <ul>
              {baisModList.map((bais) =>
                bais.itSolutioning?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
          <p>{"AI Solutioning: "}</p>
          <section>
            <ul>
              {baisModList.map((bais) =>
                bais.aiSolutioning?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
          <p>{"IT Business Innovation and Entrepreneurship: "}</p>
          <section>
            <ul>
              {baisModList.map((bais) =>
                bais.itBizInnoEntr?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
          <p>{"IT Security and Legal Aspects: "}</p>
          <section>
            <ul>
              {baisModList.map((bais) =>
                bais.itSecAndLegal?.map((mod) => modCard(mod, handleDragStart)) ?? []
              )}
            </ul>
          </section>
        </>
      );
    };
    const specs = () => {
      if (!selectedSpec || !baisModList) {
        return;
      }
      let specList = null;
      if (selectedSpec == "aiGovAndMgtSpec") {
        specList = baisModList.map((bais) => bais.aiGovAndMgtSpec);
      }
      if (selectedSpec == "digiProdAndPlatformMgtSpec") {
        specList = baisModList.map((bais) => bais.digiProdAndPlatformMgtSpec);
      }
      if (selectedSpec == "finTechSpec") {
        specList = baisModList.map((bais) => bais.finTechSpec);
      }
      return (
        <section>
          <ul>
            {!specList
              ? specList
              : specList.map((mods) => mods?.map((mod) => modCard(mod, handleDragStart)))}
          </ul>
        </section>
      );
    };
    return (
      <section>
        <p>{commonCurriculum({ residence, handleDragStart, selectedCommonMods, setSelectedCommonMods })}</p>
        <h4>Foundation mods</h4>
        <ul>{foundationMods}</ul>
        <h4>Math mods</h4>
        <ul>{mathMods}</ul>
        <p>
          <label>
            {"Internship duration: "}
            <select
              value={selectedInternship}
              onChange={(e) => setSelectedInternship(e.target.value)}
            >
              <option value="sixMths">6</option>
              <option value="threeMths">3</option>
            </select>
            <p>{internMods()}</p>
          </label>
        </p>
        <h4>{"Electives (complete 5, at least 3 courses at level 4000): "}</h4>
        <p>{electives()}</p>
        <p>
          <label>
            <h4>
              {"Specialisation: "}
              <select
                value={selectedSpec}
                onChange={(e) => setSelectedSpec(e.target.value)}
              >
                <option value="aiGovAndMgtSpec">
                  Artificial Intelligence (AI) Governance and Management
                </option>
                <option value="digiProdAndPlatformMgtSpec">
                  Digital Product and Platform Management
                </option>
                <option value="finTechSpec">Financial Technology</option>
              </select>
            </h4>
            <p>Complete any 5 courses below:</p>
            <p>{specs()}</p>
          </label>
        </p>
      </section>
    );
  } else {
    return <p>CS1010, CS2030, CS2040</p>;
  }
}
