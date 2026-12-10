import type { CSSProperties } from "react";

export const container: CSSProperties = {
  background: "black",
  minHeight: "100vh",
  padding: "20px",
  color: "white",
};

export const headerStyle: CSSProperties = {
  textAlign: "center",
  color: "red",
  backgroundColor: "goldenrod",
  padding: "20px",
  fontFamily: "Tahoma",
  fontSize: "48px",
};

export const majorStyle: CSSProperties = {
  color: "gold",
  backgroundColor: "black",
  padding: "10px",
  fontFamily: "Sans-Serif",
  fontSize: "28px",
};

export const inputBox: CSSProperties = {
  display: "flex",
  justifyContent: "center",
  marginBottom: "20px",
};

export const columnStyle: CSSProperties = {
  flex: 1,
  margin: "10px",
  background: "gray",
  borderRadius: "8px",
  padding: "10px",
  minHeight: "250px",
};

export const card: CSSProperties = {
  background: "black",
  padding: "10px",
  marginTop: "10px",
  display: "inline-flex",
  width: "fit-content",
  maxWidth: "100%",
  alignItems: "center",
  cursor: "grab",
  border: "5px solid red",
};