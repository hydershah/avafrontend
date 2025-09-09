import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/signin");

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
      <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[color:var(--foreground)] to-[color:var(--accent)] bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-sm text-[color:var(--muted)] opacity-80">Configure your compliance workspace preferences and AI behavior</p>
          </div>
          <div className="glass-subtle px-4 py-2 rounded-lg">
            <div className="text-sm font-medium text-[color:var(--foreground)]">
              {session.user?.email}
            </div>
            <div className="text-xs text-[color:var(--accent)] opacity-80">
              {session.user?.specialization || 'Compliance Specialist'}
            </div>
          </div>
        </div>
        
        {/* Settings Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-[color:var(--accent)] text-white rounded-lg text-sm font-medium whitespace-nowrap">
            Knowledge Base
          </button>
          <button className="px-4 py-2 glass-subtle rounded-lg text-sm font-medium whitespace-nowrap hover:bg-[color:var(--glass-bg)] transition-colors">
            AI Preferences
          </button>
          <button className="px-4 py-2 glass-subtle rounded-lg text-sm font-medium whitespace-nowrap hover:bg-[color:var(--glass-bg)] transition-colors">
            Security
          </button>
          <button className="px-4 py-2 glass-subtle rounded-lg text-sm font-medium whitespace-nowrap hover:bg-[color:var(--glass-bg)] transition-colors">
            Notifications
          </button>
        </div>
      </div>
      
      <div className="max-w-5xl space-y-8">
        {/* RAG Corpus Section */}
        <div className="glass rounded-xl border border-[color:var(--glass-border)] overflow-hidden">
          <div className="bg-gradient-to-r from-[color:var(--accent-muted)] to-transparent p-6 border-b border-[color:var(--glass-border)]">
            <div className="flex items-center justify-between">
            <div className="space-y-2">
                <h2 className="text-xl font-semibold">
                  Knowledge Base Configuration
              </h2>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                  Select regulatory frameworks and configure AI knowledge sources
              </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-medium">3 Active Sources</span>
              </div>
            </div>
          </div>
          
          <div className="p-8 space-y-6">
            
            <form className="space-y-8">
              {/* Regulatory Frameworks */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Regulatory Frameworks</h3>
                  <button type="button" className="text-sm text-[color:var(--accent)] hover:underline">
                    View All Available
                  </button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                {/* VARA Option */}
                  <div className="glass-subtle rounded-xl p-5 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group hover:shadow-lg">
                  <label className="flex items-start gap-4 cursor-pointer">
                      <div className="relative flex items-center mt-1">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="sr-only peer"
                      />
                        <div className="w-6 h-6 border-2 border-[color:var(--glass-border)] rounded-lg bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <div className="font-bold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors text-lg">
                        VARA
                      </div>
                          <div className="text-sm text-[color:var(--muted)] opacity-80 leading-relaxed">
                            Virtual Assets Regulatory Authority - UAE digital asset regulations and compliance frameworks
                          </div>
                      </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-[color:var(--accent)] bg-opacity-10 text-[color:var(--accent)] text-xs font-semibold rounded-full">
                          Active
                        </span>
                        <span className="text-xs text-[color:var(--muted)] opacity-60">
                              1,247 documents
                            </span>
                          </div>
                          <span className="text-xs text-[color:var(--muted)] opacity-60">
                            Updated Dec 2024
                        </span>
                      </div>
                    </div>
          </label>
                </div>

                {/* ADGM Option */}
                  <div className="glass-subtle rounded-xl p-5 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group hover:shadow-lg">
                  <label className="flex items-start gap-4 cursor-pointer">
                      <div className="relative flex items-center mt-1">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                      />
                        <div className="w-6 h-6 border-2 border-[color:var(--glass-border)] rounded-lg bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <div className="font-bold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors text-lg">
                        ADGM
                      </div>
                          <div className="text-sm text-[color:var(--muted)] opacity-80 leading-relaxed">
                            Abu Dhabi Global Market - Comprehensive financial services regulatory framework
                          </div>
                      </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-[color:var(--muted)] bg-opacity-20 text-[color:var(--muted)] text-xs font-semibold rounded-full">
                          Available
                        </span>
                        <span className="text-xs text-[color:var(--muted)] opacity-60">
                              892 documents
                            </span>
                          </div>
                          <span className="text-xs text-[color:var(--muted)] opacity-60">
                            Updated Nov 2024
                        </span>
                      </div>
                    </div>
          </label>
                </div>

                {/* EU DORA Option */}
                  <div className="glass-subtle rounded-xl p-5 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group hover:shadow-lg">
                  <label className="flex items-start gap-4 cursor-pointer">
                      <div className="relative flex items-center mt-1">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                      />
                        <div className="w-6 h-6 border-2 border-[color:var(--glass-border)] rounded-lg bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                          <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <div className="font-bold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors text-lg">
                        EU DORA
                      </div>
                          <div className="text-sm text-[color:var(--muted)] opacity-80 leading-relaxed">
                        Digital Operational Resilience Act - EU financial services ICT risk management
                      </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-[color:var(--muted)] bg-opacity-20 text-[color:var(--muted)] text-xs font-semibold rounded-full">
                          Available
                        </span>
                        <span className="text-xs text-[color:var(--muted)] opacity-60">
                              634 documents
                            </span>
                          </div>
                          <span className="text-xs text-[color:var(--muted)] opacity-60">
                            Updated Oct 2024
                        </span>
                      </div>
                    </div>
          </label>
                  </div>

                  {/* MiCA Option */}
                  <div className="glass-subtle rounded-xl p-5 border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all group hover:shadow-lg">
                    <label className="flex items-start gap-4 cursor-pointer">
                      <div className="relative flex items-center mt-1">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="sr-only peer"
                        />
                        <div className="w-6 h-6 border-2 border-[color:var(--glass-border)] rounded-lg bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200">
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <div className="font-bold text-[color:var(--foreground)] group-hover:text-[color:var(--accent)] transition-colors text-lg">
                            MiCA
                          </div>
                          <div className="text-sm text-[color:var(--muted)] opacity-80 leading-relaxed">
                            Markets in Crypto-Assets Regulation - EU comprehensive crypto asset framework
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-[color:var(--accent)] bg-opacity-10 text-[color:var(--accent)] text-xs font-semibold rounded-full">
                              Active
                            </span>
                            <span className="text-xs text-[color:var(--muted)] opacity-60">
                              456 documents
                            </span>
                          </div>
                          <span className="text-xs text-[color:var(--muted)] opacity-60">
                            Updated Dec 2024
                          </span>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Knowledge Base Settings */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Knowledge Base Settings</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[color:var(--foreground)]">
                      Search Relevance Threshold
                    </label>
                    <select className="input w-full px-3 py-2 text-sm rounded-lg">
                      <option>High Precision (0.8)</option>
                      <option selected>Balanced (0.7)</option>
                      <option>High Recall (0.6)</option>
                    </select>
                    <p className="text-xs text-[color:var(--muted)] opacity-70">
                      Higher values return more precise but fewer results
                    </p>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[color:var(--foreground)]">
                      Max Results per Query
                    </label>
                    <select className="input w-full px-3 py-2 text-sm rounded-lg">
                      <option>5 Results</option>
                      <option selected>10 Results</option>
                      <option>15 Results</option>
                      <option>20 Results</option>
                    </select>
                    <p className="text-xs text-[color:var(--muted)] opacity-70">
                      Number of relevant documents to consider
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-[color:var(--glass-border)]">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-[color:var(--foreground)]">
                    3 frameworks selected • 2,137 total documents
                  </div>
                  <div className="text-xs text-[color:var(--muted)] opacity-70">
                    Changes will take effect immediately and improve AI responses
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" className="btn px-6 py-2 text-sm font-medium">
                    Reset to Defaults
                  </button>
                  <button type="submit" className="btn-primary px-8 py-2 text-sm font-medium">
                    Save Configuration
                  </button>
                </div>
              </div>
      </form>
          </div>
        </div>

        {/* AI Preferences Section */}
        <div className="glass rounded-xl border border-[color:var(--glass-border)] overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500/10 to-transparent p-6 border-b border-[color:var(--glass-border)]">
            <div className="flex items-center justify-between">
            <div className="space-y-2">
                <h2 className="text-xl font-semibold">
                  AI Behavior & Preferences
                </h2>
                <p className="text-sm text-[color:var(--muted)] opacity-80">
                  Configure how AI assists with document generation and analysis
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-8 space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Response Style */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Response Style</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="response_style" value="formal" defaultChecked className="sr-only peer" />
                    <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Formal & Professional</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Legal and regulatory tone</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="response_style" value="balanced" className="sr-only peer" />
                    <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Balanced</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Professional but accessible</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="response_style" value="conversational" className="sr-only peer" />
                    <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Conversational</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Friendly and approachable</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Output Length */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Default Output Length</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="output_length" value="concise" className="sr-only peer" />
                    <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Concise</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Brief summaries and key points</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="output_length" value="detailed" defaultChecked className="sr-only peer" />
                    <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Detailed</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Comprehensive explanations</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="output_length" value="comprehensive" className="sr-only peer" />
                    <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                    <div>
                      <div className="font-medium text-sm">Comprehensive</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">In-depth analysis with examples</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Citation Preferences */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Citation & References</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <label className="flex items-center gap-3 cursor-pointer p-4 glass-subtle rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200">
                  </div>
                  <div>
                    <div className="font-medium text-sm">Include Citations</div>
                    <div className="text-xs text-[color:var(--muted)] opacity-70">Reference source documents</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-4 glass-subtle rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200">
                  </div>
                  <div>
                    <div className="font-medium text-sm">Show Confidence</div>
                    <div className="text-xs text-[color:var(--muted)] opacity-70">Display AI confidence levels</div>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer p-4 glass-subtle rounded-lg border border-[color:var(--glass-border)] hover:border-[color:var(--accent)] transition-all">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-5 h-5 border-2 border-[color:var(--glass-border)] rounded bg-[color:var(--glass-bg)] peer-checked:bg-[color:var(--accent)] peer-checked:border-[color:var(--accent)] transition-all duration-200">
                  </div>
                  <div>
                    <div className="font-medium text-sm">Auto-Format</div>
                    <div className="text-xs text-[color:var(--muted)] opacity-70">Format citations automatically</div>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Privacy Section */}
        <div className="glass rounded-xl border border-[color:var(--glass-border)] overflow-hidden">
          <div className="bg-gradient-to-r from-red-500/10 to-transparent p-6 border-b border-[color:var(--glass-border)]">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold">
                  Security & Privacy
              </h2>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                  Manage data security and privacy preferences
              </p>
            </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-medium">Secure</span>
              </div>
            </div>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Data Handling</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer p-3 glass-subtle rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Store Chat History</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Keep conversations for future reference</div>
                    </div>
                    <div className="relative">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] transition-all duration-200">
                        <div className="w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer p-3 glass-subtle rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Analytics & Insights</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Help improve AI performance</div>
                    </div>
                    <div className="relative">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] transition-all duration-200">
                        <div className="w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
                      </div>
                    </div>
                  </label>
                </div>
            </div>
            
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[color:var(--foreground)]">Access Control</h3>
                <div className="space-y-3">
                  <div className="p-3 glass-subtle rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-sm">Session Timeout</div>
                      <span className="text-xs text-[color:var(--accent)]">8 hours</span>
                    </div>
                    <input type="range" min="1" max="24" defaultValue="8" className="w-full h-2 bg-[color:var(--glass-border)] rounded-lg appearance-none slider" />
                    <div className="flex justify-between text-xs text-[color:var(--muted)] opacity-60 mt-1">
                      <span>1h</span>
                      <span>24h</span>
                    </div>
                  </div>
                  <label className="flex items-center justify-between cursor-pointer p-3 glass-subtle rounded-lg">
                    <div>
                      <div className="font-medium text-sm">Two-Factor Authentication</div>
                      <div className="text-xs text-[color:var(--muted)] opacity-70">Enhanced security for login</div>
                    </div>
                    <div className="relative">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-[color:var(--glass-border)] rounded-full peer-checked:bg-[color:var(--accent)] transition-all duration-200">
                        <div className="w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


