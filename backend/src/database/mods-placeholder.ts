import { randomUUID } from "crypto"; // random number generator

type Major = "cs" | "bza" | "bais" | "ai" | "is"; // to filter the foundation mods 

export type Mod = { code: string; name: string; id: string; credits: number; foundation: Map<Major, boolean> };

export const foundation_mods: Mod[] = [
  { code: "CS1231S", name: "Discrete Structures", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["is", true ]]) },
  { code: "CS2030", name: "Programming Methodology II", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ], [ "bais", true ]]) },
  { code: "CS2030S", name: "Programming Methodology II", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["ai", true ], ["is", true ]]) },
  { code: "CS2040", name: "Data Structures and Algorithms", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ], [ "bais", true ]]) },
  { code: "CS2040S", name: "Data Structures and Algorithms", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["ai", true ], ["is", true ]]) },
  { code: "CS2100", name: "Computer Organisation", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["is", true ]]) },
  { code: "CS2101", name: "Effective Communication for Computing Professionals", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["ai", true ], ["is", true ]]) },
  { code: "CS2103T", name: "Software Engineering and Object-Oriented Programming", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["ai", true ], ["is", true ]]) },
  { code: "CS2105", name: "Introduction to Computer Networks", id: randomUUID(), credits: 4, foundation: new Map([["is", true ]]) },
  { code: "CS2106", name: "Introduction to Operating Systems", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["is", true ]]) },
  { code: "CS2107", name: "Introduction to Information Security", id: randomUUID(), credits: 4, foundation: new Map([["is", true ]]) },
  { code: "CS2109S", name: "Introduction to AI and Machine Learning", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["ai", true ]]) },
  { code: "CS3230", name: "Design and Analysis of Algorithms", id: randomUUID(), credits: 4, foundation: new Map([[ "cs", true ], ["ai", true ]]) },
  { code: "CS3235", name: "Computer Security", id: randomUUID(), credits: 4, foundation: new Map([["is", true ]]) },
  { code: "CS3263", name: "Foundations of Artificial Intelligence", id: randomUUID(), credits: 4, foundation: new Map([[ "ai", true ]]) },
  { code: "CS3264", name: "Foundations of Machine Learning", id: randomUUID(), credits: 4, foundation: new Map([[ "ai", true ]]) },
  { code: "CS3268", name: "Responsible AI: from Algorithms to Impact", id: randomUUID(), credits: 4, foundation: new Map([[ "ai", true ]]) },
  { code: "CS4243", name: "Computer Vision and Pattern Recognition", id: randomUUID(), credits: 4, foundation: new Map([[ "ai", true ]]) }, // this or CS4248
  { code: "CS4248", name: "Natural Language Processing", id: randomUUID(), credits: 4, foundation: new Map([[ "ai", true ]]) }, // this or CS4243
  { code: "BT2101", name: "Econometrics Modeling for Business Analytics", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ]]) },
  { code: "BT2102", name: "Data Management and Visualisation", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ], ["bais", true ]]) },
  { code: "BT3103", name: "Application Systems Development for Business Analytics", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ]]) },
  { code: "BT4101", name: "B.Sc. Dissertation", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ]]) },
  { code: "BT4103", name: "Business Analytics Capstone Project", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ]]) },
  { code: "IS2101", name: "Business and Technical Communication", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ], ["bais", true ]]) },
  { code: "IS2108", name: "Full-stack Software Engineering for AI Solutions I", id: randomUUID(), credits: 4, foundation: new Map([[ "bais", true ]]) },
  { code: "IS2109", name: "AI and Machine Learning Techniques I", id: randomUUID(), credits: 4, foundation: new Map([[ "bais", true ]]) },
  { code: "IS3103", name: "Information Systems Leadership and Communication", id: randomUUID(), credits: 4, foundation: new Map([[ "bza", true ], ["bais", true ]]) },
  { code: "IS4108", name: "AI Solutioning Capstone Project", id: randomUUID(), credits: 4, foundation: new Map([[ "bais", true ]]) },
  { code: "IS4231", name: "Information Security Management", id: randomUUID(), credits: 4, foundation: new Map([[ "is", true ]]) },
  { code: "CP4101", name: "B.Comp Dissertation", id: randomUUID(), credits: 4, foundation: new Map([[ "bais", true ]]) },
]; // placeholder for foundation mods data 