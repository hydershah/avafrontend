import { auth, signOut } from "@/auth";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth();

  return (
    <div className="min-h-screen grid grid-rows-[64px_1fr]">
      <header className="glass-strong px-6 flex items-center justify-between border-b border-[color:var(--glass-border)]">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-xl font-bold tracking-tight bg-gradient-to-r from-[color:var(--accent)] to-[color:var(--foreground)] bg-clip-text text-transparent">
            CO Engine
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link className="hover:text-[color:var(--accent)] transition-colors relative group" href="/dashboard">
              Chat
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--accent)] transition-all group-hover:w-full"></span>
            </Link>
            <Link className="hover:text-[color:var(--accent)] transition-colors relative group" href="/dashboard/templates">
              Templates
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--accent)] transition-all group-hover:w-full"></span>
            </Link>
            <Link className="hover:text-[color:var(--accent)] transition-colors relative group" href="/dashboard/settings">
              Settings
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--accent)] transition-all group-hover:w-full"></span>
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <form action={async () => { "use server"; await signOut({ redirectTo: "/signin" }); }}>
            <button className="btn text-sm font-medium">Sign out</button>
          </form>
        </div>
      </header>
      <div className="min-h-[calc(100vh-64px)] grid grid-cols-1 md:grid-cols-[320px_1fr]">
        <aside className="hidden md:block glass-subtle p-6 space-y-6 border-r border-[color:var(--glass-border)]">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Compliance Workspace</h2>
            <p className="text-sm text-[color:var(--muted)] opacity-80">AI-powered policy generation</p>
          </div>
          <nav className="space-y-3">
            <Link className="flex items-center gap-3 p-3 rounded-lg hover:bg-[color:var(--glass-bg)] transition-all group" href="/dashboard">
              <div className="w-2 h-2 rounded-full bg-[color:var(--accent)] opacity-60 group-hover:opacity-100"></div>
              <span className="font-medium">Chat Assistant</span>
            </Link>
            <Link className="flex items-center gap-3 p-3 rounded-lg hover:bg-[color:var(--glass-bg)] transition-all group" href="/dashboard/templates">
              <div className="w-2 h-2 rounded-full bg-[color:var(--accent)] opacity-60 group-hover:opacity-100"></div>
              <span className="font-medium">Templates</span>
            </Link>
            <Link className="flex items-center gap-3 p-3 rounded-lg hover:bg-[color:var(--glass-bg)] transition-all group" href="/dashboard/settings">
              <div className="w-2 h-2 rounded-full bg-[color:var(--accent)] opacity-60 group-hover:opacity-100"></div>
              <span className="font-medium">Settings</span>
            </Link>
          </nav>
        </aside>
        <main className="p-6 container-page">
          {children}
        </main>
      </div>
    </div>
  );
}


