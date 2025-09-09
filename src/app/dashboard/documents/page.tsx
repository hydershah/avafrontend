import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DocumentUpload from "@/components/DocumentUpload";
import DocumentList from "@/components/DocumentList";

export default async function DocumentsPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Document Library</h1>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            Upload and manage regulatory documents for AI assistance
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          <div className="glass rounded-xl p-6 border border-[color:var(--glass-border)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Upload Documents</h2>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                Upload regulatory documents, guidelines, and templates to enhance AI responses
              </p>
            </div>
            <DocumentUpload 
              jurisdiction={session.user?.specialization || ""}
              category="regulatory"
            />
          </div>
        </div>

        {/* Info Panel */}
        <div className="space-y-4">
          <div className="glass rounded-xl p-5 border border-[color:var(--glass-border)]">
            <h3 className="font-semibold mb-3">Supported Formats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full"></div>
                <span>PDF Documents</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full"></div>
                <span>Word Documents (.doc, .docx)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[color:var(--accent)] rounded-full"></div>
                <span>Maximum size: 10MB</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-5 border border-[color:var(--glass-border)]">
            <h3 className="font-semibold mb-3">Document Categories</h3>
            <div className="space-y-2 text-sm text-[color:var(--muted)]">
              <div>• Regulatory Guidelines</div>
              <div>• Compliance Frameworks</div>
              <div>• Policy Templates</div>
              <div>• Legal Requirements</div>
              <div>• Industry Standards</div>
            </div>
          </div>

          <div className="glass rounded-xl p-5 border border-[color:var(--glass-border)]">
            <h3 className="font-semibold mb-3">How It Works</h3>
            <div className="space-y-3 text-sm text-[color:var(--muted)]">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-[color:var(--accent)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-[color:var(--accent)]">1</span>
                </div>
                <div>Upload regulatory documents and templates</div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-[color:var(--accent)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-[color:var(--accent)]">2</span>
                </div>
                <div>AI processes and indexes the content</div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-[color:var(--accent)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-[color:var(--accent)]">3</span>
                </div>
                <div>Enhanced responses with regulatory context</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Document List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your Documents</h2>
          <div className="text-sm text-[color:var(--muted)]">
            Manage your regulatory documents and templates
          </div>
        </div>
        <DocumentList />
      </div>
    </div>
  );
}
