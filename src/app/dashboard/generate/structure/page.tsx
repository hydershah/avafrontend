import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DocumentGenerator from "@/components/DocumentGenerator";

const structureTemplates = [
  {
    id: 'governance-framework',
    name: 'Governance Framework',
    description: 'Organizational governance structure and accountability framework',
    example: 'Board structure, committee roles, reporting lines, decision-making authority'
  },
  {
    id: 'organizational-chart',
    name: 'Organizational Structure',
    description: 'Comprehensive organizational chart and role definitions',
    example: 'Reporting hierarchy, department structure, role responsibilities'
  },
  {
    id: 'committee-structure',
    name: 'Committee Structure',
    description: 'Board and management committee organization and charters',
    example: 'Committee mandates, membership, meeting frequency, reporting'
  },
  {
    id: 'three-lines-defense',
    name: 'Three Lines of Defense',
    description: 'Risk management and control framework structure',
    example: 'Business lines, risk management, internal audit roles and responsibilities'
  },
  {
    id: 'compliance-framework',
    name: 'Compliance Framework',
    description: 'Regulatory compliance organizational structure',
    example: 'Compliance function, regulatory mapping, accountability matrix'
  },
  {
    id: 'risk-framework',
    name: 'Risk Management Framework',
    description: 'Enterprise risk management organizational structure',
    example: 'Risk governance, risk committees, risk appetite framework'
  }
];

export default async function StructureGeneratorPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <DocumentGenerator
      documentType="structure"
      title="Structure Documents"
      description="Generate organizational frameworks, governance structures, and foundational compliance documents"
      templates={structureTemplates}
      icon={
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-7H5m14 14H5" />
        </svg>
      }
      color="from-blue-500 to-cyan-500"
    />
  );
}
