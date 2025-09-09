import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const documentTypes = [
  {
    id: 'structure',
    title: 'Structure Documents',
    description: 'Organizational frameworks, governance structures, and foundational documents',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-7H5m14 14H5" />
      </svg>
    ),
    examples: ['Organizational Chart', 'Governance Framework', 'Committee Structure', 'Reporting Lines'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'policy',
    title: 'Policy Documents',
    description: 'High-level policies and strategic documents for compliance and governance',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    examples: ['Risk Management Policy', 'AML/KYC Policy', 'Data Protection Policy', 'Cybersecurity Policy'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'procedure',
    title: 'Procedure Documents',
    description: 'Step-by-step procedures and operational guidelines for daily operations',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    examples: ['Customer Onboarding', 'Transaction Monitoring', 'Incident Response', 'Audit Procedures'],
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 'process',
    title: 'Process Documents',
    description: 'Business processes, workflows, and operational process documentation',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    examples: ['Workflow Diagrams', 'Process Maps', 'Business Process Documentation', 'Operational Flows'],
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'custom',
    title: 'Custom Documents',
    description: 'Tailored documents based on your specific requirements and templates',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    examples: ['Custom Templates', 'Specialized Reports', 'Unique Frameworks', 'Bespoke Documents'],
    color: 'from-indigo-500 to-purple-500'
  }
];

export default async function TemplatesPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Document Templates</h1>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            Choose a document type to generate professional compliance documents
          </p>
        </div>
        <div className="glass-subtle px-4 py-2 rounded-lg">
          <div className="text-sm font-medium text-[color:var(--foreground)]">
            {session.user?.email}
          </div>
          <div className="text-xs text-[color:var(--accent)] opacity-80">
            {session.user?.specialization}
          </div>
        </div>
      </div>

      {/* Document Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documentTypes.map((docType) => (
          <Link
            key={docType.id}
            href={`/dashboard/generate/${docType.id}`}
            className="group"
          >
            <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 transition-all duration-200 hover:scale-[1.02] cursor-pointer">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${docType.color} flex items-center justify-center text-white shadow-lg`}>
                  {docType.icon}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors">
                  {docType.title}
                </h3>
                <p className="text-sm text-[color:var(--muted)] opacity-80 leading-relaxed">
                  {docType.description}
                </p>

                {/* Examples */}
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[color:var(--foreground)] opacity-70">
                    Examples:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {docType.examples.slice(0, 2).map((example, index) => (
                      <span
                        key={index}
                        className="text-xs px-2 py-1 rounded-full bg-[color:var(--glass-border)] text-[color:var(--foreground)] opacity-60"
                      >
                        {example}
                      </span>
                    ))}
                    {docType.examples.length > 2 && (
                      <span className="text-xs px-2 py-1 text-[color:var(--muted)] opacity-50">
                        +{docType.examples.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-[color:var(--glass-border)]/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-[color:var(--accent)]/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.436L3 21l2.436-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z" />
              </svg>
            </div>
            <div>
              <div className="font-medium text-sm">Chat Assistant</div>
              <div className="text-xs text-[color:var(--muted)] opacity-80">Get AI help with documents</div>
            </div>
          </Link>

          <Link
            href="/dashboard/documents"
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-[color:var(--glass-border)]/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-[color:var(--accent)]/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div className="font-medium text-sm">Document Library</div>
              <div className="text-xs text-[color:var(--muted)] opacity-80">Manage your documents</div>
            </div>
          </Link>

          <Link
            href="/dashboard/generate"
            className="flex items-center gap-3 p-4 rounded-lg hover:bg-[color:var(--glass-border)]/50 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-[color:var(--accent)]/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <div className="font-medium text-sm">Generation Hub</div>
              <div className="text-xs text-[color:var(--muted)] opacity-80">All generation tools</div>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Templates */}
      <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
        <h2 className="text-lg font-semibold mb-4">Recent Templates</h2>
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-full glass-subtle flex items-center justify-center mx-auto mb-3">
            <svg className="w-8 h-8 text-[color:var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="font-medium text-[color:var(--foreground)] mb-1">No recent templates</h3>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            Start generating documents to see your recent templates here
          </p>
        </div>
      </div>
    </div>
  );
}