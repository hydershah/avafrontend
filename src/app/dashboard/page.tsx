import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  // Ensures session on server (middleware also protects route)
  const session = await auth();
  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">Welcome to AJAX Platform</h1>
        <p className="text-gray-400 text-lg">
          Your comprehensive compliance management system
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Document Generation Section */}
        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-gray-800">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Document Generation</h2>
            <p className="text-gray-400">Create compliance documents using AI assistance</p>
          </div>

          <div className="space-y-4">
            <Link 
              href="/dashboard/structure"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Structure Documents</h3>
                  <p className="text-gray-400 text-sm">Generate organizational structure documents</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>

            <Link 
              href="/dashboard/policy"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Policy Documents</h3>
                  <p className="text-gray-400 text-sm">Create and manage compliance policies</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>

            <Link 
              href="/dashboard/procedure"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Procedure Documents</h3>
                  <p className="text-gray-400 text-sm">Generate step-by-step procedures</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>

            <Link 
              href="/dashboard/process"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Process Documents</h3>
                  <p className="text-gray-400 text-sm">Document business processes</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Tools & Resources Section */}
        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-gray-800">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Tools & Resources</h2>
            <p className="text-gray-400">Access additional compliance tools and resources</p>
          </div>

          <div className="space-y-4">
            <Link 
              href="/dashboard/documents"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Document Library</h3>
                  <p className="text-gray-400 text-sm">Upload and manage your documents</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>

            <Link 
              href="/dashboard/templates"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Templates</h3>
                  <p className="text-gray-400 text-sm">Browse and use document templates</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>

            <Link 
              href="/dashboard/chat"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">AI Assistant</h3>
                  <p className="text-gray-400 text-sm">Chat with AI for compliance guidance</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>

            <Link 
              href="/dashboard/custom"
              className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">Custom Documents</h3>
                  <p className="text-gray-400 text-sm">Create custom compliance documents</p>
                </div>
                <div className="text-gray-400">→</div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Status Section */}
      <div className="bg-[#1a1a1a] rounded-lg p-6 border border-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">System Status</h2>
            <p className="text-gray-400">All systems operational</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-500 text-sm">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
}