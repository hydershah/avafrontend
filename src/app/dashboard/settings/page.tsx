import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/signin");

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-[color:var(--muted)] opacity-80">Configure your compliance workspace preferences</p>
      </div>
      
      <div className="max-w-4xl space-y-8">
        {/* RAG Corpus Section */}
        <div className="glass rounded-xl border border-[color:var(--glass-border)] p-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[color:var(--accent)] bg-opacity-10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                RAG Corpus
              </h2>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                Select which regulatory frameworks to include in your knowledge base
              </p>
            </div>
            
            <form className="space-y-6">
              <div className="grid gap-4">
                {/* VARA Option */}
                <div className="glass-subtle rounded-lg p-4 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group">
                  <label className="flex items-start gap-4 cursor-pointer">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="sr-only peer"
                      />
                      <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="font-semibold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors">
                        VARA
                      </div>
                      <div className="text-sm text-[color:var(--muted)] opacity-80">
                        Virtual Assets Regulatory Authority - UAE digital asset regulations
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-1 bg-[color:var(--accent)] bg-opacity-10 text-[color:var(--accent)] text-xs font-medium rounded-full">
                          Active
                        </span>
                        <span className="text-xs text-[color:var(--muted)] opacity-60">
                          Last updated: Dec 2024
                        </span>
                      </div>
                    </div>
          </label>
                </div>

                {/* ADGM Option */}
                <div className="glass-subtle rounded-lg p-4 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group">
                  <label className="flex items-start gap-4 cursor-pointer">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                      />
                      <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="font-semibold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors">
                        ADGM
                      </div>
                      <div className="text-sm text-[color:var(--muted)] opacity-80">
                        Abu Dhabi Global Market - Financial services regulatory framework
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-1 bg-[color:var(--muted)] bg-opacity-20 text-[color:var(--muted)] text-xs font-medium rounded-full">
                          Available
                        </span>
                        <span className="text-xs text-[color:var(--muted)] opacity-60">
                          Last updated: Nov 2024
                        </span>
                      </div>
                    </div>
          </label>
                </div>

                {/* EU DORA Option */}
                <div className="glass-subtle rounded-lg p-4 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group">
                  <label className="flex items-start gap-4 cursor-pointer">
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                      />
                      <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                        <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="font-semibold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors">
                        EU DORA
                      </div>
                      <div className="text-sm text-[color:var(--muted)] opacity-80">
                        Digital Operational Resilience Act - EU financial services ICT risk management
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-1 bg-[color:var(--muted)] bg-opacity-20 text-[color:var(--muted)] text-xs font-medium rounded-full">
                          Available
                        </span>
                        <span className="text-xs text-[color:var(--muted)] opacity-60">
                          Last updated: Oct 2024
                        </span>
                      </div>
                    </div>
          </label>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[color:var(--glass-border)]">
                <div className="text-sm text-[color:var(--muted)] opacity-80">
                  Selected frameworks will be used for document generation
                </div>
                <div className="flex gap-3">
                  <button type="button" className="btn px-4 py-2 text-sm font-medium">
                    Reset
                  </button>
                  <button type="submit" className="btn-primary px-6 py-2 text-sm font-medium">
                    Save Changes
        </button>
                </div>
              </div>
      </form>
          </div>
        </div>

        {/* Additional Settings Section */}
        <div className="glass rounded-xl border border-[color:var(--glass-border)] p-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[color:var(--accent)] bg-opacity-10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                Preferences
              </h2>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                Customize your workspace experience
              </p>
            </div>
            
            <div className="text-sm text-[color:var(--muted)] opacity-60 italic">
              Additional settings coming soon...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


