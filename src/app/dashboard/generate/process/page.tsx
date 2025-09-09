import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DocumentGenerator from "@/components/DocumentGenerator";

const processTemplates = [
  {
    id: 'business-process',
    name: 'Business Process Documentation',
    description: 'End-to-end business process mapping and documentation',
    example: 'Process flows, decision points, inputs/outputs, stakeholder roles'
  },
  {
    id: 'workflow-diagram',
    name: 'Workflow Diagrams',
    description: 'Visual workflow documentation with process steps',
    example: 'Swimlane diagrams, flowcharts, process maps, decision trees'
  },
  {
    id: 'operational-process',
    name: 'Operational Process',
    description: 'Day-to-day operational processes and standard operating procedures',
    example: 'Daily operations, quality control, performance monitoring'
  },
  {
    id: 'approval-process',
    name: 'Approval Process',
    description: 'Multi-level approval workflows and authorization matrices',
    example: 'Approval thresholds, escalation paths, sign-off requirements'
  },
  {
    id: 'exception-process',
    name: 'Exception Handling Process',
    description: 'Exception identification, escalation, and resolution processes',
    example: 'Exception criteria, investigation procedures, resolution tracking'
  },
  {
    id: 'reporting-process',
    name: 'Reporting Process',
    description: 'Regulatory and management reporting processes',
    example: 'Report generation, validation, submission, archival'
  }
];

export default async function ProcessGeneratorPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <DocumentGenerator
      documentType="process"
      title="Process Documents"
      description="Generate comprehensive business process documentation, workflows, and operational procedures"
      templates={processTemplates}
      icon={
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      }
      color="from-orange-500 to-red-500"
    />
  );
}
