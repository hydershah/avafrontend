"use client";

type Props = {
  value: {
    jurisdiction: string;
    sector: string;
    area: string;
    document: string;
    docType: string;
    agentInstruction: string;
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
          <option value="VARA">VARA</option>
          <option value="ADGM">ADGM</option>
          <option value="EU-DORA">EU DORA</option>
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
          <option value="Digital Assets">Digital Assets</option>
          <option value="AI">AI</option>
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
          Type
        </label>
        <input
          id="docType"
          className="input p-3 rounded-lg w-full text-sm placeholder:text-[color:var(--muted)] placeholder:opacity-60"
          placeholder="e.g., Policy, Framework, Process"
          value={value.docType}
          onChange={(e) => onChange({ ...value, docType: e.target.value })}
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="agentInstruction" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
          Agent Instruction
        </label>
        <input
          id="agentInstruction"
          className="input p-3 rounded-lg w-full text-sm placeholder:text-[color:var(--muted)] placeholder:opacity-60"
          placeholder="Select profile or write brief"
          value={value.agentInstruction}
          onChange={(e) => onChange({ ...value, agentInstruction: e.target.value })}
        />
      </div>
    </div>
  );
}
