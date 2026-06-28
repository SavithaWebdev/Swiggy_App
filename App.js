import React from "react";
import ReactDom from "react-dom/client";

const el = React.createElement("h1", {}, "Hey you!");
const root = ReactDom.createRoot(document.getElementById("root"));
root.render(el);
