"use client";

import DocumentSelector from "./DocumentSelector";

const JURISDICTIONS = [
  { value: "VARA", label: "VARA (UAE)" },
  { value: "ADGM", label: "ADGM (UAE)" },
  { value: "EU-DORA", label: "EU DORA" },
  { value: "AI-Governance", label: "AI Governance" },
];

const SECTORS = [
  { value: "Digital Assets", label: "Digital Assets" },
  { value: "AI", label: "AI & Machine Learning" },
  { value: "Financial Services", label: "Financial Services" },
  { value: "Technology", label: "Technology" },
];

const DOCUMENT_TYPES = [
  { value: "Policy", label: "Policy" },
  { value: "Procedure", label: "Procedure" },
  { value: "Framework", label: "Framework" },
  { value: "Process", label: "Process" },
  { value: "Guideline", label: "Guideline" },
  { value: "Standard", label: "Standard" },
];

const AGENT_INSTRUCTIONS = [
  { value: "compliance_officer", label: "Compliance Officer" },
  { value: "risk_manager", label: "Risk Manager" },
  { value: "legal_counsel", label: "Legal Counsel" },
  { value: "auditor", label: "Auditor" },
  { value: "consultant", label: "Consultant" },
  { value: "custom", label: "Custom Instructions" },
];

type Props = {
  value: {
    jurisdiction: string;
    sector: string;
    area: string;
    document: string;
    docType: string;
    agentInstruction: string;
    selectedDocuments?: string[];
  };
  onChange: (next: Props["value"]) => void;
};

export default function Selectors({ value, onChange }: Props) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="space-y-2">
        <label htmlFor="jurisdiction" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Jurisdiction
        </label>
        <select
          id="jurisdiction"
          className="input p-3 rounded-lg w-full text-sm"
          value={value.jurisdiction}
          onChange={(e) => onChange({ ...value, jurisdiction: e.target.value })}
        >
          <option value="">Select Jurisdiction</option>
          {JURISDICTIONS.map((jurisdiction) => (
            <option key={jurisdiction.value} value={jurisdiction.value}>
              {jurisdiction.label}
            </option>
          ))}
        </select>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="sector" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Sector
        </label>
        <select
          id="sector"
          className="input p-3 rounded-lg w-full text-sm"
          value={value.sector}
          onChange={(e) => onChange({ ...value, sector: e.target.value })}
        >
          <option value="">Select Sector</option>
          {SECTORS.map((sector) => (
            <option key={sector.value} value={sector.value}>
              {sector.label}
            </option>
          ))}
        </select>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="area" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Area
        </label>
        <input
          id="area"
          className="input p-3 rounded-lg w-full text-sm placeholder:text-[color:var(--muted)] placeholder:opacity-60"
          placeholder="e.g., Broker, Custody"
          value={value.area}
          onChange={(e) => onChange({ ...value, area: e.target.value })}
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="document" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Document
        </label>
        <input
          id="document"
          className="input p-3 rounded-lg w-full text-sm placeholder:text-[color:var(--muted)] placeholder:opacity-60"
          placeholder="e.g., Risk Management"
          value={value.document}
          onChange={(e) => onChange({ ...value, document: e.target.value })}
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="docType" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Document Type
        </label>
        <select
          id="docType"
          className="input p-3 rounded-lg w-full text-sm"
          value={value.docType}
          onChange={(e) => onChange({ ...value, docType: e.target.value })}
        >
          <option value="">Select Type</option>
          {DOCUMENT_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="agentInstruction" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Agent Role
        </label>
        <select
          id="agentInstruction"
          className="input p-3 rounded-lg w-full text-sm"
          value={value.agentInstruction}
          onChange={(e) => onChange({ ...value, agentInstruction: e.target.value })}
        >
          <option value="">Select Role</option>
          {AGENT_INSTRUCTIONS.map((instruction) => (
            <option key={instruction.value} value={instruction.value}>
              {instruction.label}
            </option>
          ))}
        </select>
      </div>
      
      <div className="md:col-span-3">
        <DocumentSelector
          selectedDocuments={value.selectedDocuments || []}
          onSelectionChange={(documentIds) => 
            onChange({ ...value, selectedDocuments: documentIds })
          }
          jurisdiction={value.jurisdiction}
        />
      </div>
    </div>
  );
}
