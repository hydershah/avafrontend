import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DocumentGenerator from "@/components/DocumentGenerator";

const policyTemplates = [
  {
    id: 'risk-management',
    name: 'Risk Management Policy',
    description: 'Comprehensive risk management framework and governance',
    example: 'Enterprise risk assessment, risk appetite, mitigation strategies'
  },
  {
    id: 'aml-kyc',
    name: 'AML/KYC Policy',
    description: 'Anti-money laundering and know your customer procedures',
    example: 'Customer due diligence, transaction monitoring, suspicious activity reporting'
  },
  {
    id: 'data-protection',
    name: 'Data Protection Policy',
    description: 'Data privacy, security, and compliance framework',
    example: 'GDPR compliance, data handling, privacy by design'
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Policy',
    description: 'Information security governance and protection measures',
    example: 'Security controls, incident response, access management'
  },
  {
    id: 'operational-risk',
    name: 'Operational Risk Policy',
    description: 'Operational risk management and control framework',
    example: 'Process controls, business continuity, operational resilience'
  },
  {
    id: 'governance',
    name: 'Corporate Governance Policy',
    description: 'Board governance, oversight, and accountability framework',
    example: 'Board responsibilities, committee structure, governance principles'
  }
];

export default async function PolicyGeneratorPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <DocumentGenerator
      documentType="policy"
      title="Policy Documents"
      description="Generate comprehensive policy documents for governance, risk management, and regulatory compliance"
      templates={policyTemplates}
      icon={
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
      color="from-purple-500 to-pink-500"
    />
  );
}
