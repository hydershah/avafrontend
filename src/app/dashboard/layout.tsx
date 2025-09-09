import { auth, signOut } from "@/auth";
import Link from "next/link";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Top Header */}
      <header className="bg-[#1a1a1a] border-b border-gray-800">
        <div className="px-6 py-4 flex items-center justify-between">
          {/* Left side - Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-black font-bold text-sm">AVA</span>
            </div>
            <span className="text-white font-semibold">AVA Partners</span>
          </div>

          {/* Center - Action buttons */}
          <div className="flex items-center gap-3">
            <Link href="/dashboard/templates" className="bg-[#2a2a2a] hover:bg-[#3a3a3a] px-6 py-2 rounded text-white text-sm font-medium border border-gray-700 transition-colors">
              Write
            </Link>
            <Link href="/dashboard/chat" className="bg-[#2a2a2a] hover:bg-[#3a3a3a] px-6 py-2 rounded text-white text-sm font-medium border border-gray-700 transition-colors">
              Assess
            </Link>
            <Link href="/dashboard/documents" className="bg-[#2a2a2a] hover:bg-[#3a3a3a] px-6 py-2 rounded text-white text-sm font-medium border border-gray-700 transition-colors">
              Visualize
            </Link>
          </div>

          {/* Right side - User actions */}
          <div className="flex items-center gap-4">
            <Link href="/dashboard/settings" className="text-gray-300 hover:text-white px-3 py-1 text-sm">Settings</Link>
            <form action={async () => { "use server"; await signOut({ redirectTo: "/signin" }); }}>
              <button className="text-gray-300 hover:text-white px-3 py-1 text-sm">Sign Out</button>
            </form>
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">U</span>
            </div>
          </div>
        </div>

        {/* AJAX Program Section */}
        <div className="px-6 py-4 bg-[#2a2a2a] border-t border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <h1 className="text-2xl font-bold text-white">AJAX Program</h1>
            </div>
            <div className="text-sm text-gray-300">
              VARA Compliance Officer
            </div>
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="w-80 bg-[#1a1a1a] border-r border-gray-800 flex flex-col">
          {/* Rulebooks Section */}
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-black font-bold text-xs">R</span>
              </div>
              <span className="text-white font-semibold">Rulebooks</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">A</div>
              <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">B</div>
              <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">C</div>
              <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center text-xs">D</div>
            </div>
          </div>

          {/* Tasks Section */}
          <div className="flex-1 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-black font-bold text-xs">T</span>
              </div>
              <span className="text-white font-semibold">Tasks</span>
            </div>

            <div className="space-y-3">
              <Link 
                href="/dashboard/structure"
                className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors"
              >
                <div className="text-white font-medium">Structure</div>
              </Link>
              
              <Link 
                href="/dashboard/policy"
                className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors"
              >
                <div className="text-white font-medium">Policy</div>
              </Link>
              
              <Link 
                href="/dashboard/procedure"
                className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors"
              >
                <div className="text-white font-medium">Procedure</div>
              </Link>
              
              <Link 
                href="/dashboard/process"
                className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors"
              >
                <div className="text-white font-medium">Process</div>
              </Link>
              
              <Link 
                href="/dashboard/custom"
                className="block bg-[#2a2a2a] hover:bg-[#3a3a3a] p-4 rounded-lg transition-colors"
              >
                <div className="text-white font-medium">CUSTOM</div>
              </Link>
            </div>
          </div>

          {/* Bottom Action Buttons */}
          <div className="p-6 border-t border-gray-800">
            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg text-white font-medium">
                Request Task
              </button>
              <button className="w-full bg-gray-600 hover:bg-gray-700 p-3 rounded-lg text-white font-medium">
                Prompt Guidance
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-[#0a0a0a] p-6">
          {children}
        </main>
      </div>
    </div>
  );
}