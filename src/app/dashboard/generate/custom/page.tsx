import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DocumentGenerator from "@/components/DocumentGenerator";

const customTemplates = [
  {
    id: 'custom-policy',
    name: 'Custom Policy Document',
    description: 'Create a tailored policy document based on your specific requirements',
    example: 'Specialized compliance policies, unique organizational requirements'
  },
  {
    id: 'custom-procedure',
    name: 'Custom Procedure Document',
    description: 'Generate procedures for unique business processes or requirements',
    example: 'Specialized operational procedures, custom workflows'
  },
  {
    id: 'custom-framework',
    name: 'Custom Framework',
    description: 'Build comprehensive frameworks for specific business needs',
    example: 'Industry-specific frameworks, unique compliance structures'
  },
  {
    id: 'custom-assessment',
    name: 'Custom Assessment Document',
    description: 'Create assessment templates and evaluation frameworks',
    example: 'Risk assessments, compliance evaluations, audit checklists'
  },
  {
    id: 'custom-report',
    name: 'Custom Report Template',
    description: 'Generate specialized reporting templates and formats',
    example: 'Management reports, regulatory submissions, performance dashboards'
  },
  {
    id: 'free-form',
    name: 'Free-form Document',
    description: 'Complete flexibility to create any type of compliance document',
    example: 'Unique requirements, specialized documentation, bespoke content'
  }
];

export default async function CustomGeneratorPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <DocumentGenerator
      documentType="custom"
      title="Custom Documents"
      description="Generate tailored documents based on your specific requirements and unique business needs"
      templates={customTemplates}
      icon={
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      }
      color="from-indigo-500 to-purple-500"
    />
  );
}
