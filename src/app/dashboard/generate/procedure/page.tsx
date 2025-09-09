import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DocumentGenerator from "@/components/DocumentGenerator";

const procedureTemplates = [
  {
    id: 'customer-onboarding',
    name: 'Customer Onboarding Procedure',
    description: 'Step-by-step customer onboarding and verification process',
    example: 'Account opening, identity verification, risk assessment, documentation'
  },
  {
    id: 'transaction-monitoring',
    name: 'Transaction Monitoring Procedure',
    description: 'Automated and manual transaction monitoring procedures',
    example: 'Alert investigation, case management, escalation procedures'
  },
  {
    id: 'incident-response',
    name: 'Incident Response Procedure',
    description: 'Security incident detection, response, and recovery procedures',
    example: 'Incident classification, response team activation, containment steps'
  },
  {
    id: 'audit-compliance',
    name: 'Audit & Compliance Procedure',
    description: 'Internal audit processes and regulatory compliance procedures',
    example: 'Audit planning, testing procedures, findings management, remediation'
  },
  {
    id: 'vendor-management',
    name: 'Vendor Management Procedure',
    description: 'Third-party vendor assessment and ongoing monitoring',
    example: 'Vendor due diligence, contract management, performance monitoring'
  },
  {
    id: 'change-management',
    name: 'Change Management Procedure',
    description: 'IT and business change control procedures',
    example: 'Change approval, testing requirements, rollback procedures'
  }
];

export default async function ProcedureGeneratorPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <DocumentGenerator
      documentType="procedure"
      title="Procedure Documents"
      description="Generate detailed step-by-step procedures for operational processes and compliance activities"
      templates={procedureTemplates}
      icon={
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      }
      color="from-green-500 to-teal-500"
    />
  );
}
