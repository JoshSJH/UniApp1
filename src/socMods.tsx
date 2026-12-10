import { useState } from "react";
import { nuscMods } from "./nuscMods.tsx";
import { card } from "./styles.tsx";
import type { Dispatch, SetStateAction, ReactNode } from "react";

type SelectedCommonMods = {
  inter1: string;
  inter2: string;
  cross: string;
};

type ModItem = {
  id: string | number;
  text: string;
};

type HandleDragStart = (
  item: ModItem,
  fromCol: string | null
) => void;

type CommonCurriculumProps = {
  residence: string;
  handleDragStart: HandleDragStart;
  selectedCommonMods: SelectedCommonMods;
  setSelectedCommonMods: Dispatch<SetStateAction<SelectedCommonMods>>;
};

export const socMods = [
  // all majors include + 40 UEs (InfoSec is 36 UEs)
  {
    id: 0, // Common Curriculum
    ethics: "IS1108 Digital and AI Ethics",
    interDisc: [
      // two IDs
      // rc mods may cover the IDs. eg: NHS/NST for nusc
      "CDE2501/EG2501 Liveable Cities",
      "DTK1234 Design Thinking",
      "EG1311 Design and Make",
      "IE2141 Systems Thinking and Dynamics",
      "PF1101A Project Management and Finance",
      "IS1128 IT, Management and Organisation",
      "IS2218 Digital Platforms for Businesses",
      "IS2238 Economics of IT and AI",
      "HSH1000 The Human Condition",
      "HSS1000 Understanding Social Complexity",
      "HSA1000 Asian Interconnections",
      "HSI1000 How Science Works, Why Science Works",
      "HSI2001 Scientific Inquiry & Health: Good Science, Bad Science",
      "HSI2002 Inquiry into Current Sporting Beliefs and Practices",
      "HSI2003 From DNA to Gene Therapy",
      "HSI2004 Cell Based Proteins for a Sustainable Future",
      "HSI2005 Our Science Stories and You",
      "HSI2007 Deconstructing Food",
      "HSI2008 A Brief History of Science & Why Things Often Go Wrong",
      "HSI2009 What is a Planet?",
      "HSI2010 New Worlds Beyond Earth",
      "HSI2011 The World of Quantum",
      "HSI2013 The Science of Music",
      "HSI2014 Science. Medical Technology and Society",
    ],
    crossDisc: [
      // one CD
      // rc mods may cover. eg: NSS for nusc
      "ACC1701/X/XA-XD Accounting for Decision Makers",
      "DAO2703 Operations and Technology Management",
      "MNO1706X Organisational Behavior",
      "SC1101E Making Sense of Society",
      "EL1101E The Nature of Language",
      "PE2101P Introduction to Philosophy, Politics and Economics",
      "GE2103 Our Planet: An Earth System Science Perspective",
      "XD3103 Planet Earth",
      "GE3253 Weather and Climate",
      "GE3255 Aquatic, Riparian and Coastal Systems",
      "GE3256 Earth Surface Processes, Landforms and Ecosystems",
      "SPH2002 Public Health and Epidemiology",
      "SC2226 Sociology of Mental Health",
      "NUR1113A Healthy Ageing and Well-being",
      "CDE2300 Product Design and Innovation",
      "CDE2310 Fundamentals of Systems Design",
      // or any PC || CM || LSM || ZB course
    ],
  },
  {
    id: 1, // Computer Science major
    foundation: [
      "CS1231S Discrete Structures",
      "CS2030S Programming Methodology II",
      "CS2040S Data Structures and Algorithms",
      "CS2100 Computer Organisation",
      "CS2101 Effective Communication for Computing Professionals",
      "CS2103T Software Engineering", // pri for SWE spec
      "CS2106 Introduction to Operating Systems",
      "CS2109S Introduction to AI and Machine Learning", // pri for AI spec
      "CS3230 Design and Analysis of Algorithms", // pri for Algo spec
    ],
    math: [
      // Different recommendations for math DDP
      "MA1521 Calculus for Computing",
      "MA1522 Linear Algebra for Computing",
      "ST2334 Probability and Statistics",
    ], // Specialisations:
    algoAndTheory: [
      {
        primary: [
          "CS3230 Design and Analysis of Algorithms",
          "CS3231 Theory of Computation",
          "CS3236 Introduction to Information Theory",
          "CS4231 Parallel and Distributed Algorithms",
          "CS4234 Optimisation Algorithms",
          "CS4330 Combinatorial Methods in Bioinformatics",
          "CS4430 Computational Complexity",
        ],
        elective: [
          "CS3233 Competitive Programming",
          "CS4257 Algorithmic Foundations of Privacy",
          "CS4261 Algorithmic Mechanism Design",
          "CS4268 Quantum Computing",
          "CS4269 Fundamentals of Logic in Computer Science",
          "CS4330 Combinatorial Methods in Bioinformatics",
          "CS5234 Algorithms at Scale",
          "CS5236 Advanced Automata Theory",
          "CS5237 Computational Geometry and Applications",
          "CS5238 Advanced Combinatorial Methods in Bioinformatics",
          "CS5330 Randomized Algorithms",
        ],
      },
    ],
    ai: [
      {
        primary: [
          "CS2109S Introduction to AI and Machine Learning", // foundation mod
          "CS3243 Introduction to Artificial Intelligence",
          "CS3244 Machine Learning",
          "CS3263 Foundations of Artificial Intelligence",
          "CS3264 Foundations of Machine Learning",
          "CS3268 Responsible AI: From Algorithms to Impact",
          "CS4243 Computer Vision and Pattern Recognition",
          "CS4244 Knowledge Representation and Reasoning",
          "CS4246 AI Planning and Decision Making",
          "CS4248 Natural Language Processing",
          "CS4262 Machine Learning Systems",
        ],
        elective: [
          "CS4220 Knowledge Discovery Methods in Bioinformatics",
          "CS4261 Algorithmic Mechanism Design",
          "CS4269 Fundamentals of Logic in Computer Science",
          "CS4277 3D Computer Vision",
          "CS4278 Intelligent Robots: Algorithms and Systems",
          "CS5215 Constraint Processing",
          "CS5228 Knowledge Discovery and Data Mining",
          "CS5242 Neural Networks and Deep Learning",
          "CS5260 Neural Networks and Deep Learning II",
          "CS5340 Uncertainty Modelling in AI",
          "CS5339 Theory and Algorithms for Machine Learning",
        ],
      },
    ],
    compGames: [
      {
        primary: [
          "CS3241 Computer Graphics",
          "CS3242 3D Modelling and Animation",
          "CS3247 Game Development",
          "CS4247 Graphics Rendering Techniques",
          "CS4350 Game Development Project",
        ],
        elective: [
          "CS3218 Multimodal Processing in Mobile Platforms",
          "CS3240 Interaction Design",
          "CS3249 Conversational User Interface",
          "CS4240 Interaction Design for Virtual and Augmented Reality",
          "CS4243 Computer Vision and Pattern Recognition",
          "CS4249 Quantitative Methods of Human-Computer Interaction",
          "CS4351 Real-time Graphics",
          "CS5237 Computational Geometry and Applications",
          "CS5240 Theoretical Foundation of Multimedia",
          "CS5343 Advanced Computer Animation",
          "CS5346 Information Visualisation",
        ],
      },
    ],
    compSec: [
      {
        primary: [
          "CS2107 Introduction to Information Security",
          "CS3235 Computer Security",
          "CS4236 Cryptography Theory and Practice",
          "CS4230 Foundations of Modern Cryptography",
          "CS4238 Computer Security Practice",
          "CS4239 Software Security",
        ],
        elective: [
          "CS3221 Operating Systems Design and Pragmatics",
          "CS4257 Algorithmic Foundations of Privacy",
          "CS4276 IoT Security",
          "CS5231 Systems Security",
          "CS5250 Advanced Operating Systems",
          "CS5321 Network Security",
          "CS5322 Database Security",
          "CS5331 Web Security",
          "CS5332 Biometric Authentication",
          "IFS4101 Legal Aspects of Information Security",
          "IFS4102 Digital Forensics",
          "IFS4103 Penetration Testing Practice",
        ],
      },
    ],
    database: [
      {
        primary: [
          "CS2102 Database Systems",
          "CS3223 Database Systems Implementation",
          "CS4221 Database Applications Design and Tuning",
          "CS4224 Distributed Databases",
          "CS4225 Big Data Systems for Data Science",
        ],
        elective: [
          "CS4220 Knowledge Discovery Methods in Bioinformatics",
          "CS5226 Database Tuning",
          "CS5228 Knowledge Discovery and Data Mining",
          "CS5322 Database Security",
        ],
      },
    ],
    humanComp: [
      {
        primary: [
          "CS2111 Human-centred Computing",
          "CS3240 Interaction Design",
          "CS3249 Conversational User Interface",
          "CS4249 Quantitative Methods of Human-Computer Interaction",
          "CS4353 Interactive Systems Development Project",
        ],
        elective: [
          "CS4240 Interaction Design for Virtual and Augmented Reality",
          "CS5346 Information Visualisation",
        ],
      },
    ],
    multimedia: [
      {
        primary: [
          "CS2108 Introduction to Media Computing",
          "CS3245 Information Retrieval",
          "CS4242 Social Media Computing",
          "CS4248 Natural Language Processing",
          "CS4347 Sound and Music Computing",
        ],
        elective: ["CS5246 Text Mining", "CS5241 Speech Processing"],
      },
    ],
    networking: [
      {
        primary: [
          "CS2105 Introduction to Computer Networks",
          "CS3103 Computer Networks Practice",
          "CS4222 Wireless Networking",
          "CS4226 Internet Architecture",
          "CS4231 Parallel and Distributed Algorithms",
        ],
        elective: [
          "CS3237 Introduction to Internet of Things",
          "CS4344 Networked and Mobile Gaming",
          "CS5223 Distributed Systems",
          "CS5224 Cloud Computing",
          "CS5229 Advanced Computer Networks",
          "CS5248 Systems Support for Continuous Media",
          "CS5321 Network Security",
        ],
      },
    ],
    parallel: [
      {
        primary: [
          "CS3210 Parallel Computing",
          "CS3211 Parallel and Concurrent Programming",
          "CS4231 Parallel and Distributed Algorithms",
          "CS4223 Multi-core Architecture",
        ],
        elective: [
          "CS5222 Advanced Computer Architectures",
          "CS5223 Distributed Systems",
          "CS5224 Cloud Computing",
          "CS5239 Computer System Performance Analysis",
          "CS5250 Advanced Operating Systems",
        ],
      },
    ],
    progLang: [
      {
        primary: [
          "CS2104 Programming Language Concepts",
          "CS3211 Parallel and Concurrent Programming",
          "CS4212 Compiler Design",
          "CS4215 Programming Language Implementation",
        ],
        elective: [
          "CS3234 Logic for Proofs and Programs",
          "CS4216 Constraint Logic Programming",
          "CS5232 Formal Specification & Design Techniques",
          "CS5214 Design of Optimising Compilers",
          "CS5215 Constraint Processing",
          "CS5218 Principles and Practice of Program Analysis",
        ],
      },
    ],
    swe: [
      {
        primary: [
          "CS2103/T Software Engineering",
          "CS3213 Foundations of Software Engineering",
          "CS3217 Software Engineering on Modern Application Platforms",
          "CS3219 Software Engineering Principles and Patterns",
          "CS3282 Thematic Systems Project II",
          "CS4211 Formal Methods for Software Engineering",
          "CS4218 Software Testing",
          "CS4239 Software Security",
        ],
        elective: [
          "CS3203 Software Engineering Project",
          "CS3281 Thematic Systems Project I",
          "CS3216 Software Development on Evolving Platforms",
          "CS3226 Web Programming and Applications",
          "CS3234 Logic for Proofs and Programs",
          "CS5219 Automatic Software Validation",
          "CS5232 Formal Specification & Design Techniques",
          "CS5272 Embedded Software Design",
        ],
      },
    ],
    otherElecs: [
      "CS2220 Introduction to Computational Biology",
      "CS5233 Simulation and Modeling Techniques",
    ],
    sixMthIndustryEx: [
      // 12 units
      "CP3880 Advanced Technology Attachment Programme",
      "IS4010 Digital Transformation Leadership Programme",
      "ETP3201L Innovation & Enterprise Internship",
    ],
    threeMthIndustryEx: [
      // 6 units
      "CP3200 Internship",
      "CP3202 Internship II",
      "CP3107 Computing for Social Service Agencies I",
      "CP3110 Computing for Social Service Agencies II",
      "ETP3205 Innovation & Enterprise Internship",
    ],
  },
  {
    id: 2, // Business Analytics
    foundation: [
      "BT2101 Econometrics Modeling for Business Analytics",
      "BT2102 Data Management and Visualisation",
      "CS2030 Programming Methodology II",
      "CS2040 Data Structures and Algorithms",
      "IS2101 Business and Technical Communication",
      "BT3103 Application Systems Development for Business Analytics",
      "IS3103 Information Systems Leadership and Communication",
      "BT4103 Business Analytics Capstone Project", // 8 units
      "BT4101 B.Sc. Dissertation", // 12 units, either this or industry experience
    ],
    math: [
      // Different recommendations for math DDP
      "MA1521 Calculus for Computing",
      "MA1522 Linear Algebra for Computing",
      "ST2334 Probability and Statistics",
    ],
    bizApp: [
      "IE3120 Manufacturing Logistics",
      "IS3150 Digital Media Marketing",
      "IS3240 Digital Platform Strategy and Architecture",
      "BT4013 Analytics for Capital Market Trading and Investment",
      "BT4016 Risk Analytics for Financial Services",
      "BT4211 Data-Driven Marketing",
      "BT4212 Search Engine Optimization and Analytics",
      "DBA4811 Analytical Tools for Consulting",
      "IS4241 Social Media Network Analysis",
      "IS4242 Intelligent Systems and Techniques",
      "IS4250 IT-enabled Healthcare Solutioning",
      "IS4262 Digital Product Management",
    ],
    analyticsMethods: [
      "BT3017 Feature Engineering for Machine Learning",
      "BT3102 Computational Methods for Business Analytics",
      "BT3104 Optimization Methods for Business Analytics",
      "CS3243 Introduction to Artificial Intelligence",
      "CS3244 Machine Learning",
      "CS4248 Natural Language Processing",
      "BT4012 Fraud Analytics",
      "BT4015 Geospatial Analytics",
      "BT4221 Advanced Analytics with Big Data Technologies",
      "BT4222 Mining Web Data for Business Insights",
      "BT4240 Machine Learning for Predictive Data Analytics",
      "BT4241 Causal Impact Analytics for Business Applications",
      "IS4241 Social Media Network Analysis",
      "ST4245 Statistical Methods for Finance",
    ],
    techImplementation: [
      "IS3107 Data Engineering",
      "IS3221 ERP Systems with Analytics Solutions",
      "BT4014 Analytics Driven Design of Adaptive Systems",
      "BT4301 Business Analytics Solutions Development and Deployment",
      "IS4226 Systematic Trading Strategies and Systems",
      "IS4228 Information Technologies in Financial Services",
      "IS4234 Governance, Regulation, and Compliance Technology",
      "IS4246 Smart Systems and AI Governance",
      "IS4302 Blockchain and Distributed Ledger Technologies",
      "IS4303 IT-Mediated Financial Solutions and Platforms",
    ], // Specialisations:
    finAnalytics: [
      "BT3102 Computational Methods for Business Applications",
      "BT4012 Fraud Analytics",
      "BT4013 Analytics for Capital Market Trading and Investment",
      "BT4016 Risk Analytics for Financial Services",
      "BT4221 Advanced Analytics with Big Data Technologies",
      "IS4226 Systematic Trading Strategies and Systems",
      "IS4228 Information Technologies in Financial Services",
      "IS4234 Governance, Regulation, and Compliance Technology",
      "IS4302 Blockchain and Distributed Ledger Technologies",
      "IS4303 IT-mediated Financial Solutions and Platforms",
    ],
    mlAnalytics: [
      "BT3017 Feature Engineering for Machine Learning",
      "BT4012 Fraud Analytics",
      "BT4014 Analytics Driven Design of Adaptive Systems",
      "BT4221 Advanced Analytics with Big Data Technologies",
      "BT4222 Mining Web Data for Business Insights",
      "BT4240 Machine Learning for Predictive Data Analytics",
      "BT4241 Causal Impact Analytics for Business Applications",
      "BT4301 Business Analytics Solutions Development and Deployment",
      "CS3243 Introduction to Artificial Intelligence",
      "CS4248 Natural Language Processing",
      "IS4246 Smart Systems and AI Governance",
    ],
    marketAnalytics: [
      "BT3017 Feature Engineering for Machine Learning",
      "BT4014 Analytics Driven Design of Adaptive Systems",
      "BT4015 Geospatial Analytics",
      "BT4211 Data-Driven Marketing",
      "BT4212 Search Engine Optimization and Analytics",
      "BT4222 Mining Web Data for Business Insights",
      "IS3150 Digital Media Marketing",
      "IS4241 Social Media Network Analysis",
      "IS4262 Digital Product Management",
    ],
    sixMthIndustryEx: [
      "CP3880 Advanced Technology Attachment Programme",
      "IS4010 Digital Transformation Leadership Programme",
    ],
    threeMthIndustryEx: ["CP3200 Internship", "CP3202 Internship II"],
    addOntoInternship: [
      "CP3201 Industry Seminar", // 2 units
      "CS4352 Industry Seminar in Cybersecurity", // 2 units
      "IS4236 Cloud Services and Infrastructure Management", // 4 units
      "IS4243 Digital Transformation Consulting", // 4 units
      "BT4301 Business Analytics Solutions Development and Deployment", // 4 units
    ],
  },
  {
    id: 3, // Business Artificial Intelligence Systems
    foundation: [
      "BT2102 Data Management and Visualisation",
      "CS2030 Programming Methodology II",
      "CS2040 Data Structures and Algorithms",
      "IS2101 Business and Technical Communication",
      "IS2108 Full-stack Software Engineering for AI Solutions I",
      "IS2109 AI and Machine Learning Techniques I",
      "IS3103 Digital Transformation and Leadership Communication",
      "IS4108 AI Solutioning Capstone Project", // 8 units
      "CP4101 B.Comp Dissertation", // 12 units, either this or industry experience
    ],
    math: [
      // Different recommendations for math DDP
      "MA1521 Calculus for Computing",
      "MA1522 Linear Algebra for Computing",
      "ST2334 Probability and Statistics",
    ],
    digitalBiz: [
      "IS3150 Digital Media Marketing",
      "IS3240 Digital Platform Strategy and Architecture",
      "IS4262 Digital Product Management",
    ],
    finTech: [
      "IS4226 Systematic Trading Strategies and Systems",
      "IS4228 Information Technologies in Financial Services",
      "IS4302 Blockchain and Distributed Ledger Technologies",
      "IS4303 IT-Mediated Financial Solutions and Platforms",
    ],
    itSolutioning: [
      "CS2105 Introduction to Computer Networks",
      "IS2102 Requirements Analysis for Business IT Systems",
      "IS3108 Full-stack Software Engineering for AI Solutions II",
      "IS3221 ERP Systems with Analytics Solutions",
      "IS4100 IT Project Management",
      "IS4234 Governance, Regulation, and Compliance Technology",
      "IS4236 Cloud Services and Infrastructure Management",
      "IS4243 Digital Transformation Consulting",
      "IS4248 Digital Business and the Metaverse",
      "IS4250 IT-enabled Healthcare Solutioning",
      "IS4301 Agile IT with DevOps",
    ],
    aiSolutioning: [
      "BT3017 Feature Engineering for Machine Learning",
      "BT4014 Analytics Driven Design of Adaptive Systems",
      "BT4221 Advanced Analytics with Big Data Technologies",
      "BT4301 Business Analytics Solutions and Development",
      "IS3107 Data Engineering",
      "IS3109 AI and Machine Learning Techniques II",
      "IS4151 AIoT Solutions and Development",
      "IS4246 Smart Systems and AI Governance",
      "IS4400 Human-AI Interaction",
      "IS4401 Generative AI and Business Applications",
      "IS4402 Machine Learning with Unstructured Data",
    ],
    itBizInnoEntr: [
      "CP3100 Information Systems and Analytics Research Methodology",
      "IS3251 Principles of Technology Entrepreneurship",
      "IS4152 Affective Computing",
      "IS4241 Social Media Network Analysis",
      "IS4261 Designing AI-driven Business Innovations",
    ],
    itSecAndLegal: [
      "CS2107 Introduction to Information Security",
      "IFS4101 Legal Aspects of Information Security",
      "IS4231 Information Security Management",
      "IS4233 Legal Aspects of Information Technology",
      "IS4238 Strategic Cybersecurity",
    ], // Specialisations:
    aiGovAndMgtSpec: [
      "IS4233 Legal Aspects of Information Technology",
      "IS4234 Governance, Regulation, and Compliance Technology",
      "IS4236 Cloud Services and Infrastructure Management",
      "IS4238 Strategic Cybersecurity",
      "IS4243 Digital Transformation Consulting",
      "IS4246 Smart Systems and AI Governance",
      "IS4400 Human-AI Interaction",
    ],
    digiProdAndPlatformMgtSpec: [
      "IS3150 Digital Media Marketing",
      "IS3240 Digital Platform Strategy and Architecture",
      "IS4233 Legal Aspects of Information Technology",
      "IS4236 Cloud Services and Infrastructure Management",
      "IS4241 Social Media Network Analysis",
      "IS4243 Digital Transformation Consulting",
      "IS4250 IT-enabled Healthcare Solutioning",
      "IS4261 Designing AI-driven Business Innovations",
      "IS4262 Digital Product Management",
    ],
    finTechSpec: [
      "BT4014 Analytics Driven Design of Adaptive Systems",
      "IS3107 Data Engineering",
      "IS4226 Systematic Trading Strategies and Systems",
      "IS4228 Information Technologies in Financial Services",
      "IS4234 Governance, Regulation, and Compliance Technology",
      "IS4246 Smart Systems and AI Governance",
      "IS4302 Blockchain and Distributed Ledger Technologies",
      "IS4303 IT-Mediated Financial Solutions and Platforms",
    ],
    sixMthIndustryEx: [
      "CP3880 Advanced Technology Attachment Programme",
      "IS4010 Digital Transformation Leadership Programme",
    ],
    threeMthIndustryEx: ["CP3200 Internship", "CP3202 Internship II"],
    addOntoInternship: [
      "CP3201 Industry Seminar", // 2 units
      "CS4352 Industry Seminar in Cybersecurity", // 2 units
      "IS4236 Cloud Services and Infrastructure Management", // 4 units
      "IS4243 Digital Transformation Consulting", // 4 units
      "IS4301 Agile IT with DevOps", // 4 units
      "BT4301 Business Analytics Solutions Development and Deployment", // 4 units
    ],
  },
  {
    id: 4, // Artificial Intelligence
    foundation: [
      "CS2030S Programming Methodology II",
      "CS2040S Data Structures and Algorithms",
      "CS2101 Effective Communication for Computing Professionals",
      "CS2103T Software Engineering",
      "CS3230 Design and Analysis of Algorithms",
      "CS2109S Introduction to AI and Machine Learning",
      "CS3263 Foundations of Artificial Intelligence",
      "CS3264 Foundations of Machine Learning",
      "CS3268 Responsible AI: from Algorithms to Impact",
      "CS4243 Computer Vision and Pattern Recognition", // this or CS4248
      "CS4248 Natural Language Processing", // this or CS4243
    ],
    technicalElecs: [
      "CS4220 Knowledge Discovery Methods in Bioinformatics",
      "CS4225 Big Data Systems for Data Science",
      "CS4240 Interaction Design for Virtual and Augmented Reality",
      "CS4244 Knowledge Representation and Reasoning",
      "CS4246 AI Planning and Decision Making",
      "CS4261 Algorithmic Mechanism Design",
      "CS4262 Machine Learning Systems",
      "CS4347 Sound and Music Computing",
      "CS4277 3D Computer Vision",
      "CS4278 Intelligent Robots: Algorithms and Systems",
    ],
    math: [
      // Different recommendations for math DDP
      "CS1231S Discrete Structures",
      "CS2251 Optimization for Machine Learning",
      "MA1521 Calculus for Computing",
      "MA1522 Linear Algebra for Computing",
      "ST2334 Probability and Statistics",
    ],
    sixMthIndustryEx: [
      // 12 units
      "CP3880 Advanced Technology Attachment Programme",
      "IS4010 Digital Transformation Leadership Programme",
      "ETP3201L Innovation & Enterprise Internship",
    ],
    threeMthIndustryEx: [
      // 6 units
      "CP3200 Internship",
      "CP3202 Internship II",
      "CP3107 Computing for Social Service Agencies I",
      "CP3110 Computing for Social Service Agencies II",
      "ETP3205 Innovation & Enterprise Internship",
    ],
  },
  {
    id: 5, // Information Security
    foundation: [
      "CS1231S Discrete Structures",
      "CS2030 Programming Methodology II",
      "CS2040C Data Structures and Algorithms",
      "CS2100 Computer Organisation",
      "CS2101 Effective Communication for Computing Professionals",
      "CS2103T Software Engineering",
      "CS2105 Introduction to Computer Networks",
      "CS2106 Introduction to Operating Systems",
    ],
    math: [
      // Different recommendations for math DDP
      "MA1521 Calculus for Computing",
      "MA1522 Linear Algebra for Computing",
      "ST2334 Probability and Statistics",
    ],
    majorReqs: [
      "CS2107 Introduction to Information Security",
      "CS3235 Computer Security",
      "IFS4205 Information Security Capstone Project", // 8 units, either this or CS4238 + IFS4103
      "CS4238 Computer Security Practice",
      "IFS4103 Penetration Testing Practice",
      "IS4231 Information Security Management",
    ],
    technicalElecs: [
      "CS4230 Foundations of Modern Cryptography",
      "CS4236 Cryptography Theory and Practice", // either this or MA4261
      "MA4261 Coding and Cryptography", // either this or CS4236
      "CS4238 Computer Security Practice",
      "CS4239 Software Security",
      "CS4257 Algorithmic Foundations of Privacy",
      "CS4276 IoT Security",
      "CS5231 Systems Security",
      "CS5321 Network Security",
      "CS5322 Database Security",
      "CS5331 Web Security",
      "CS5332 Biometric Authentication",
      "IFS4101 Legal Aspects of Information Security",
      "IFS4102 Digital Forensics",
      "IFS4103 Penetration Testing Practice",
      "IS4204 IT Governance",
      "IS4233 Legal Aspects of Information Technology",
      "IS4234 Governance, Regulation, and Compliance Technology",
      "IS4238 Strategic Cybersecurity",
      "IS4302 Blockchain and Distributed Ledger Technologies",
    ],
    sixMthIndustryEx: [
      // 12 units
      "CP3880 Advanced Technology Attachment Programme",
      "IS4010 Digital Transformation Leadership Programme",
      "TR3202 Start-up Internship Programme",
    ],
    threeMthIndustryEx: [
      // 6 units
      "CP3200 Internship",
      "CP3202 Internship II",
      "CP3107 Computing for Social Service Agencies I",
      "CP3110 Computing for Social Service Agencies II",
    ],
  },
];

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
