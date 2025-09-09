import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import SelectorsPanel from "@/components/SelectorsPanel";

export default async function DashboardPage() {
  // Ensures session on server (middleware also protects route)
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Chat Assistant</h1>
          <p className="text-sm text-[color:var(--muted)] opacity-80">Generate compliance documents with AI assistance</p>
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
      
      <div className="grid grid-rows-[auto_1fr_auto] h-[calc(100vh-200px)] gap-6">
        <div className="glass rounded-xl p-5 border border-[color:var(--glass-border)]">
          <div className="mb-4">
            <h2 className="text-lg font-semibold mb-2">Configuration</h2>
            <p className="text-sm text-[color:var(--muted)] opacity-80">Set your parameters for document generation</p>
          </div>
          <SelectorsPanel />
        </div>
        
        <section className="glass rounded-xl p-6 overflow-auto border border-[color:var(--glass-border)] relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full glass-subtle flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-[color:var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.436L3 21l2.436-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">Start your conversation</h3>
                <p className="text-sm text-[color:var(--muted)] opacity-80">Your AI-generated compliance documents will appear here</p>
              </div>
            </div>
          </div>
        </section>
        
        <form className="flex gap-3">
          <input
            className="flex-1 input p-4 rounded-xl text-sm placeholder:text-[color:var(--muted)] placeholder:opacity-60"
            placeholder="Write a policy for VARA Broker custody..."
          />
          <button className="btn-primary px-6 py-4 rounded-xl font-medium">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}


