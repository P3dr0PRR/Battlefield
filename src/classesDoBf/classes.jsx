import React from "react";
import { Assault } from "./Assault.jsx";
import { Engineer } from "./engineer.jsx";
import { Recon } from "./recon.jsx";
import { Support } from "./support.jsx";

const Classes = ({ classe }) => {
  if (classe === "Assault") {
    return <Assault />;
  } else if (classe === "Engineer") {
    return <Engineer />;
  } else if (classe === "Recon") {
    return <Recon />;
  } else {
    return <Support />;
  }
};

export { Classes };
