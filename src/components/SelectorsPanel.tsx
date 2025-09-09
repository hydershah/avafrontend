"use client";

import { useState } from "react";
import Selectors from "./Selectors";

type SelectorState = {
  jurisdiction: string;
  sector: string;
  area: string;
  document: string;
  docType: string;
  agentInstruction: string;
};

export default function SelectorsPanel() {
  const [value, setValue] = useState<SelectorState>({
    jurisdiction: "VARA",
    sector: "Digital Assets",
    area: "",
    document: "",
    docType: "",
    agentInstruction: "",
  });

  return <Selectors value={value} onChange={setValue} />;
}


