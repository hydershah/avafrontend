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
  selectedDocuments?: string[];
};

interface SelectorsPanelProps {
  value?: SelectorState;
  onChange?: (value: SelectorState) => void;
}

export default function SelectorsPanel({ value: externalValue, onChange: externalOnChange }: SelectorsPanelProps = {}) {
  const [internalValue, setInternalValue] = useState<SelectorState>({
    jurisdiction: "",
    sector: "",
    area: "",
    document: "",
    docType: "",
    agentInstruction: "",
    selectedDocuments: [],
  });

  const value = externalValue || internalValue;
  const onChange = externalOnChange || setInternalValue;

  return <Selectors value={value} onChange={onChange} />;
}


