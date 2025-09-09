import { auth } from "@/auth";
import { redirect } from "next/navigation";
import ChatInterface from "@/components/ChatInterface";
import Link from "next/link";

interface PageProps {
  searchParams: { category?: string };
}

export default async function ChatPage({ searchParams }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/signin");

  const categoryMap: Record<string, { name: string; description: string; color: string }> = {
    structure: { name: 'Structure', description: 'Organizational framework documents', color: 'bg-blue-500' },
    policy: { name: 'Policy', description: 'Policy and governance documents', color: 'bg-green-500' },
    procedure: { name: 'Procedure', description: 'Step-by-step procedural documents', color: 'bg-purple-500' },
    process: { name: 'Process', description: 'Business process documentation', color: 'bg-orange-500' },
    custom: { name: 'Custom', description: 'Custom compliance documents', color: 'bg-gray-500' },
  };

  const category = searchParams.category;
  const categoryInfo = category ? categoryMap[category] : null;

  return (
    <div className="space-y-6">
      {/* Header with Category Context */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard" 
            className="btn glass-subtle hover:glass-strong transition-all duration-200 px-4 py-2 rounded-xl"
          >
            ← Back
          </Link>
          
          <div className="flex items-center gap-3">
            {categoryInfo && (
              <div className={`w-12 h-12 ${categoryInfo.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                {categoryInfo.name.charAt(0)}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold">
                {categoryInfo ? `${categoryInfo.name} Generator` : 'Task Generator'}
              </h1>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                {categoryInfo ? categoryInfo.description : 'AI-powered compliance document generation'}
              </p>
            </div>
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


