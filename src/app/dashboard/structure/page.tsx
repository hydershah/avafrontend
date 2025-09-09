import { auth } from "@/auth";
import { redirect } from "next/navigation";
import ChatInterface from "@/components/ChatInterface";
import Link from "next/link";

export default async function StructurePage() {
  const session = await auth();
  if (!session?.user) redirect("/signin");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard" 
            className="btn glass-subtle hover:glass-strong transition-all duration-200 px-4 py-2 rounded-xl"
          >
            ← Back
          </Link>
          
          <div>
            <h1 className="text-2xl font-bold">Structure Generator</h1>
            <p className="text-sm text-[color:var(--muted)] opacity-80">
              Generate organizational framework documents
            </p>
          </div>
        </div>

        <div className="glass-subtle px-4 py-2 rounded-lg">
          <div className="text-sm font-medium text-[color:var(--foreground)]">
            {session.user?.email}
          </div>
          <div className="text-xs text-[color:var(--accent)] opacity-80">
            {session.user?.specialization || 'Compliance Officer'}
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <ChatInterface />
    </div>
  );
}
