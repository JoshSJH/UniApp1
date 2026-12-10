// import { useState } from "react";
import { nuscMods } from "./nuscMods.tsx";
import { card } from "./styles.tsx";
import type { Dispatch, SetStateAction, ReactNode } from "react";

type SelectedMods = {
  cultures: string;
  critique: string;
  data: string;
  digi: string;
  sg: string;
  community: string;
};

type ModItem = {
  id: string | number;
  text: string;
};

type HandleDragStart = (
  item: ModItem,
  fromCol: string | null
) => void;

type ModPickerProps = {
  label: string;
  category: keyof SelectedMods;
  options: ReactNode[];
  selectedMods: SelectedMods;
  setSelectedMods: Dispatch<SetStateAction<SelectedMods>>;
  handleDragStart: HandleDragStart;
};

export const pillarMods = [
  {
    id: 0, // Cultures and Connections
    standard: [
      "GEC1000 Globalisation and New Media",
      "GEC1001 Chinese Music, Language and Literature (In English)",
      "GEC1002 Nations & Nationalism in South Asia",
      "GEC1003 Pirates, Oceans and The Maritime World",
      "GEC1004 Samurai, Geisha, Yakuza as Self or Other",
      "GEC1005 Cultural Borrowing: Japan And China",
      "GEC1006 Understanding Consumption",
      "GEC1007 Geopolitics: Geographies of War & Peace",
      "GEC1008 Exploring Chinese Cinema: Shanghai-Hong Kong-Singapore",
      "GEC1009 Drugs and Society",
      "GEC1010 Clean Energy and Storage",
      "GEC1011 Microbes Which Changed Human History",
      "GEC1012 Understanding Globalisation",
      "GEC1013 World Religions",
      "GEC1014 Social and Cultural Studies Through Music",
      "GEC1015 Public Health in Action",
      "GEC1016 Plants and Society",
      "GEC1017 Film Art and Human Concerns",
      "GEC1018 Names as Markers of Socio-Cultural Identity",
      "GEC1019 Religion and Film",
      "GEC1020 Cultural Diversity in The Contemporary World",
      "GEC1021 The Theatre Experience",
      "GEC1023 Social History of The Piano",
      "GEC1024 Ghosts and Spirits in Society and Culture",
      "GEC1025 The Life Aquatic: Machines and The Making of The Ocean",
      "GEC1026 Art in Asia: Through Media, Style, Space and Time",
      "GEC1027 Culture in Action",
      "GEC1028 Luck",
      "GEC1029 Worlds of Football",
      "GEC1030 Metropolis: The City in World History",
      "GEC1031 Whatever It Takes? Making War on Civilians",
      "GEC1032 Home",
      "GEC1033 Maverick or Mahatma? Gandhi's Life & Legacy",
      "GEC1034/GEC1034T Understanding the Changing Global Economic Landscape",
      "GEC1035 Patrons of The Arts",
      "GEC1036 Radiation-Scientific Understanding and Public Perception",
      "GEC1037 Big Picture History",
      "GEC1038 Asian Cinema: The Silent Era",
      "GEC1039 International Relations of Asia",
      "GEC1040/GEC1040T A Culture of Sustainability",
      "GEC1041 Crime Fiction and Film across Space & Time",
      "GEC1042 Fashion: East and West",
      "GEC1043 Feasting and Fasting: Global Histories of Food",
      "GEC1044 Chinese Medicine: Theory and Practice",
      "GEC1045 Forbidden Romance in Modern Times: East and West",
      "GEC1046 Magic, Myths and Society in Southeast Asia",
      "GEC1048 Death and Dying in the Human Experience",
      "GEC1049 Powerful Court Women from Qing China and Other Cultures",
      "GEC1050 Skyscapes: Cultural Interpretations of the Sky",
      "GEC1051 Merchants, Guns and Money: The Economics of War",
      "GEC1052 From Traveller to Tourist",
      "GEC1053 Rome and the Genealogy of Urban Life",
      "GEC1054 Fungi and Society",
    ],
    rvrc: [
      "RVC1000 How in The World Do We Get Along?",
      "RVC1001 The Rocky Road to SDGs",
      "RVC2000 Culture and Sustainability in Southeast Asia",
    ],
    chs: ["HSA1000 Asian Interconnections"],
  },
  {
    id: 1, // Critique and Expression, some overlap with Writing requirement
    standard: [
      "GEX1000/GEX1000T Framing Bollywood: Unpacking the Magic",
      "GEX1001 Representation and Media",
      "GEX1002 Life, Disrupted: The Sharing Revolution",
      "GEX1003 Seeing the World Through Maps",
      "GEX1004 Bridging East and West: Exploring Chinese Communication",
      "GEX1005/GEX1005T Public Speaking and Critical Reasoning",
      "GEX1006 The Art of Science, The Science of Art",
      "GEX1009/GEX1009T Understanding Your Brain",
      "GEX1010 Thinking Like An Economist",
      "GEX1011 Science Fiction and Philosophy",
      "GEX1012 Effective Reasoning",
      "GEX1013 Reason and Persuasion",
      "GEX1014 Logic",
      "GEX1015 Life, The Universe, And Everything",
      "GEX1016 Building Relationship : Theories and Practice",
      "GEX1017 Communication and Critical Thinking for Community Leadership",
      "GEX1018 Critical Perspectives in Advertising",
      "GEX1019 The Logic of Language",
      "GEX1020 Communication in Small Groups",
      "GEX1021 What, When and Where Is Art?",
      "GEX1022 Communicating About the Arts",
      "GEX1023/GEX1023T Disney And the Theme Park World",
      "GEX1024/GEX1024T Universe, Big Bang, And Unsolved Mysteries",
      "GEX1025 Structures of Conversation",
      "GEX1026 I Do Not Think Therefore I Am",
      "GEX1027 Art and Identity",
      "GEX1029 Narrative",
      "GEX1030 Standard English Across Cultures",
      "GEX1031 Hollywood Cinema: Constructing the Realistic",
      "GEX1032 “Fake News” In the Public Sphere",
    ],
    rvrc: [
      "RVX1000 Citizen Speak: Persuasion and Polarization in Society",
      "RVX1001 Science Fiction and Society",
      "RVX1002 What Do You Mean? Meaning and Communication in Intercultural Contexts",
      "RVX1003 Print to Screen: Analysing Film Adaptation",
      "RVX1004 Cultural Expressions of Science, Technology and Warfare",
      "RVX1005 Intersectionality, Identity and Inequality in Asia",
    ],
    chs: ["HSH1000 The Human Condition"],
    cde: ["ES2631 Critique and Communication of Thinking and Design"],
    soc: ["ES2660 Communicating in the Information Age"], // for sc and ai majors
    music: ["MUH1101 Critical Approaches to Musical Discovery"],
  },
  {
    id: 2, // Data Literacy
    standard: ["GEA1000 Quantitative Reasoning with Data"],
    bza: ["BT1101 Introduction to Business Analytics"], // bza and bais
    dsa: ["DSA1101 Introduction to Data Science"],
    dse: ["DSE1101 Introduction to Data Science for Economics"],
    stats: ["ST1131 Introduction to Statistics and Statistical Computing"],
    ise: [
      "IE1111R Industrial and Systems Engineering Principles and Practice I",
    ],
    it: ["TCX2002 Introduction to Business Analytics"],
  },
  {
    id: 3, // Digital Literacy (very confusing)
    standard: [
      "GEI1000 Computational Thinking",
      "GEI1001 Computational Reasoning",
      "GEI1002 Computers and the Humanities",
    ],
    acacia: [
      "UTC2851 Problem Solving for Computing and AI",
      "UTC2852 Computational Thinking with AI",
    ],
    archi: [
      // Bachelor of Arts in Architecture, Bachelor of Arts in Industrial Design and Bachelor of Landscape Architecture students
      "AR2524 Spatial Computational Thinking",
      "ID2116 Computing for Design",
      "CS1010%/CS1010E/CS1010HS/CS1010S Programming Methodology",
    ],
    biz: [
      // Bachelor of Business Administration, Bachelor of Business Administration (Accountancy) and Bachelor of Business Administration (Real Estate) students
      "DAO1704/DAO1704X Decision Analytics using Spreadsheets",
    ],
    fass: [
      // FASS majors, PPE XDP and BES XDP students
      "GEI1001 Computational Reasoning",
      "GEI1002 Computers and the Humanities",
      "NM2207 Computational Media Literacy",
      "CM3267 Computational Thinking and Programming in Chemistry",
      "COS1000 Computational Thinking for Scientists",
      "CS1010%/CS1010E/CS1010HS/CS1010S Programming Methodology",
      "LSM2302/ZB2201 Computational Thinking for Life Sciences",
      "SP2273 Working on Interdisciplinary Science, Pythonically",
    ],
    fos: [
      // FoS majors and DSE XDP students
      "CM3267 Computational Thinking and Programming in Chemistry",
      "COS1000 Computational Thinking for Scientists",
      "CS1010%/CS1010E/CS1010HS/CS1010S Programming Methodology",
      "LSM2302/ZB2201 Computational Thinking for Life Sciences",
      "SP2273 Working on Interdisciplinary Science, Pythonically",
    ],
    geospatialInt: ["CS1010HS Programming Methodology"],
    cs: [
      // Computer Science majors and Artificial Intelligence majors
      "CS1101S Programming Methodology",
      "CS2030S Programming Methodology II",
    ],
    bza: [
      // 1010A for sem 1, 1010S for sem 2
      "CS1010A/CS1010S Programming Methodology",
      "CS2030 Programming Methodology II",
    ],
    bais: [
      "CS1010A Programming Methodology",
      "CS2030 Programming Methodology II",
    ],
    infoSec: [
      "CS1010 Programming Methodology",
      "CS1101S Programming Methodology",
      "CS2030 Programming Methodology II",
    ],
    cde: ["CS1010% Programming Methodology"],
    chemEng: ["TCN1005 MATLAB Programming for Chemical Engineers"],
    mechEng: [
      // Bachelor of Technology (Mechanical Engineering) and Bachelor of Technology (Civil Engineering) students
      "TCN1005 MATLAB Programming for Chemical Engineers",
      "TEE2101 Programming Methodology",
      "TIE2030 Programming Methodology with Python",
    ],
    infoTech: ["TCX2001 Data Structures and Algorithms"],
    electronicsEng: ["TEE2101 Programming Methodology "],
    cyberSec: [
      // Bachelor of Technology (Business Analytics), Bachelor of Technology (Cybersecurity) & Bachelor of Technology (Software Engineering) students
      "TIC2001 Data Structures and Algorithms",
    ],
    supplyChainMgt: [
      // Bachelor of Technology (Industrial & Management Engineering) & Bachelor of Technology (Supply Chain Management) students
      "TIE2030 Programming Methodology with Python",
    ],
  },
  {
    id: 4, // Singapore Studies
    standard: [
      "GESS1000/GESS1000T Global EC Dimensions of Singapore",
      "GESS1001 Changing Landscapes of Singapore",
      "GESS1002 The Biophysical Env of S'pore",
      "GESS1003 Everyday Life of Chinese Singaporeans: Past & Present (Taught in English)",
      "GESS1004 Singapore And India: Emerging Relations",
      "GESS1005 South Asia In Singapore",
      "GESS1006 Ethnicity and Nation-Building: Singapore And Malaysia",
      "GESS1007 Singapore's Business History",
      "GESS1008 Nation-Building in Singapore",
      "GESS1009 The Evolution of a Global City-State",
      "GESS1010 Popular Culture in Singapore",
      "GESS1011 Singapore Urban History & Architecture",
      "GESS1012 Islam And Contemporary Malay Society",
      "GESS1013 Singapore And Japan: Historical and Contemporary Relationships",
      "GESS1014 Managing Singapore's Built Environment",
      "GESS1015 Western Music Within a Singaporean Context",
      "GESS1016 Natural Heritage of Singapore",
      "GESS1017 Representing Singapore",
      "GESS1018 Real Estate Development & Investment Law",
      "GESS1019 Urban Planning in Singapore",
      "GESS1020 Singapore Society",
      "GESS1021 Singapore Film: Performance of Identity",
      "GESS1022 Culture and Communication in Singapore",
      "GESS1023 Who Moved My OB Markers?",
      "GESS1024 We the Citizens - Understanding Singapore's Politics",
      "GESS1025 Singapore: Imagining the Next 50 Years",
      "GESS1026/GESS1026T A History of Singapore In Ten Objects",
      "GESS1027 La Kopi: Forging of The Chinese Singaporean Community",
      "GESS1028 Cultural Performance and Practices in Singapore",
      "GESS1029 Everyday Ethics in Singapore",
      "GESS1030 Public Health in Singapore: Challenges and Changes",
      "GESS1031 State of The Art: A Current View of Music in Singapore",
      "GESS1032 Prominent Chinese in Colonial Singapore",
      "GESS1033 The Singlish Controversy",
      "GESS1034 Singapore Literature in English: Selected Texts",
      "GESS1035 Singapore and the Sea",
      "GESS1036/GESS1036T Singapore Employment Law and Policies",
      "GESS1037 Gender and Sexuality: A Singaporean History",
      "GESS1038 The Arts in Singapore Today",
    ],
    rvrc: [
      "RVSS1000 Exploring Sense of Place",
      "RVSS1001 Imagining Wakanda: Cities for Work, Life, And Play",
      "RVSS1002 Feeding the Belly of a Nation",
      "RVSS1003 Communicating the Value of Singapore’s Natural Heritage",
      "RVSS1004 Uniquely Singapore: Regardless of Race",
    ],
    chs: ["HSS1000 Understanding Social Complexity"],
    cde: [
      // Bachelor of Engineering, Bachelor of Arts in Architecture, Bachelor of Arts in Industrial Design & Bachelor in Landscape Architecture students
      "CDE2501 Sustainable Systems for Liveable Cities",
    ],
  },
  {
    id: 5, // Communities and Engagement
    standard: [
      "GEN2000 Living Culture: Engaging Indian Communities in Singapore",
      "GEN2001 Theatre and Community Engagement",
      "GEN2002X/GEN2002Y Projects Against Threat to Community",
      "GEN2003 Inclusivity and Equality: Domestic Worker Community",
      "GEN2004 Green Communities in Action: Climate, Species, Crisis",
      "GEN2005 “Chineseness“: Engaging Singapore Chinese Communities",
      "GEN2006 Communications for Inter-generational Engagement",
      "GEN2007 Resilience in Restoration",
      "GEN2008 Purposeful and Productive Ageing in the Community",
      "GEN2009 Voices from the Ground: Stories & Community Narratives",
      "GEN2050X/GEN2050Y Teach SG",
      "GEN2060X/GEN2060Y Reconnect SeniorsSG",
      "GEN2061X/GEN2061Y Support Healthy AgeingSG",
      "GEN2062X/GEN2062Y Community Activities for Seniors",
      "GEN2070X/GEN2070Y Community Link (ComLink) Befrienders",
    ],
    nusc: ["NEP3002% Impact Experience Project"],
    rvrc: [
      "RVN2000 Engaging Communities in Sustainability",
      "RVN2001 The Great Extinction: Wildlife Matters",
      "RVN2002 Wild Asia: Conservation Matters",
      "RVN2003 Understanding Disability and Fostering Inclusivity",
    ],
    biomedEng: [
      "BN4102 Gerontechnology in Ageing",
      "BN4103 Assistive Technology for Persons with Disability",
    ],
    commDev: [
      // Community Development & Leadership Minor
      "CLC1101 Engaging and Building Communities",
      "CLC2204 Community Development with Youth",
      "CLC3303 Community Leadership",
      "CLC3304A City, Culture and Community",
      "CLC3307 Learning for Social Change",
      "CLC3308 Being There: Engaging Communities on the Ground", // (from Semester 2, AY2025/26)
    ],
    commsAndNewMedia: ["NM4230 Communications for Social Change"],
    soc: [
      "CP3107 Computing for Social Service Agencies I",
      "CP3110 Computing for Social Service Agencies II",
    ],
    socialWork: [
      "SW3105 Empowering Communities: Strategies and Practices", // (from Semester 1, AY2025/26)
    ],
    seaStudies: [
      "SE3216 Migration, Diaspora and Refugees in Southeast Asia",
      "SE3226 Hard at Work: The Changing Face of Labour in Southeast Asia",
    ],
    music: ["MUA2163 Leading and Guiding Through Music"],
  },
];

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
