import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

const generationStats = {
  totalGenerated: 0,
  thisMonth: 0,
  templates: 5,
  saved: 0
};

const recentActivity = [
  // This would come from a database in production
];

export default async function GenerateHubPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Document Generation Hub</h1>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            AI-powered document generation for compliance professionals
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

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4 border border-[color:var(--glass-border)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-[color:var(--foreground)]">{generationStats.totalGenerated}</div>
              <div className="text-sm text-[color:var(--muted)] opacity-80">Total Generated</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-4 border border-[color:var(--glass-border)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-[color:var(--foreground)]">{generationStats.thisMonth}</div>
              <div className="text-sm text-[color:var(--muted)] opacity-80">This Month</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-4 border border-[color:var(--glass-border)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-[color:var(--foreground)]">{generationStats.templates}</div>
              <div className="text-sm text-[color:var(--muted)] opacity-80">Templates Available</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-7H5m14 14H5" />
              </svg>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-4 border border-[color:var(--glass-border)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-[color:var(--foreground)]">{generationStats.saved}</div>
              <div className="text-sm text-[color:var(--muted)] opacity-80">Saved Drafts</div>
            </div>
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start Generation */}
      <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
        <h2 className="text-lg font-semibold mb-4">Quick Start Generation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Link
            href="/dashboard/generate/structure"
            className="group p-4 rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 hover:bg-[color:var(--glass-border)]/30 transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-7H5m14 14H5" />
              </svg>
            </div>
            <div className="font-medium text-sm mb-1">Structure</div>
            <div className="text-xs text-[color:var(--muted)] opacity-80">Frameworks & organization</div>
          </Link>

          <Link
            href="/dashboard/generate/policy"
            className="group p-4 rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 hover:bg-[color:var(--glass-border)]/30 transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="font-medium text-sm mb-1">Policy</div>
            <div className="text-xs text-[color:var(--muted)] opacity-80">High-level policies</div>
          </Link>

          <Link
            href="/dashboard/generate/procedure"
            className="group p-4 rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 hover:bg-[color:var(--glass-border)]/30 transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div className="font-medium text-sm mb-1">Procedure</div>
            <div className="text-xs text-[color:var(--muted)] opacity-80">Step-by-step guides</div>
          </Link>

          <Link
            href="/dashboard/generate/process"
            className="group p-4 rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 hover:bg-[color:var(--glass-border)]/30 transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div className="font-medium text-sm mb-1">Process</div>
            <div className="text-xs text-[color:var(--muted)] opacity-80">Workflow documentation</div>
          </Link>

          <Link
            href="/dashboard/generate/custom"
            className="group p-4 rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)]/50 hover:bg-[color:var(--glass-border)]/30 transition-all"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
              </svg>
            </div>
            <div className="font-medium text-sm mb-1">Custom</div>
            <div className="text-xs text-[color:var(--muted)] opacity-80">Tailored documents</div>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          {recentActivity.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full glass-subtle flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-[color:var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-medium text-[color:var(--foreground)] mb-1">No recent activity</h3>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                Start generating documents to see your activity here
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Activity items would go here */}
            </div>
          )}
        </div>

        <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
          <h2 className="text-lg font-semibold mb-4">Popular Templates</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[color:var(--glass-border)]/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-sm">Risk Management Policy</div>
                  <div className="text-xs text-[color:var(--muted)] opacity-80">Policy Template</div>
                </div>
              </div>
              <Link
                href="/dashboard/generate/policy"
                className="text-xs text-[color:var(--accent)] hover:underline"
              >
                Generate
              </Link>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[color:var(--glass-border)]/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-sm">Customer Onboarding</div>
                  <div className="text-xs text-[color:var(--muted)] opacity-80">Procedure Template</div>
                </div>
              </div>
              <Link
                href="/dashboard/generate/procedure"
                className="text-xs text-[color:var(--accent)] hover:underline"
              >
                Generate
              </Link>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[color:var(--glass-border)]/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14-7H5m14 14H5" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-sm">Governance Framework</div>
                  <div className="text-xs text-[color:var(--muted)] opacity-80">Structure Template</div>
                </div>
              </div>
              <Link
                href="/dashboard/generate/structure"
                className="text-xs text-[color:var(--accent)] hover:underline"
              >
                Generate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
