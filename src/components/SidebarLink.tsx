"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarLinkProps {
  href: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
}

export default function SidebarLink({ href, icon, title, description }: SidebarLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link 
      href={href} 
      className={`sidebar-link group relative flex items-center ${icon ? 'gap-4' : 'gap-0'} p-3 rounded-xl transition-all duration-200 border sidebar-animate-in ${
        isActive 
          ? 'sidebar-link-active border-[color:var(--accent)] text-[color:var(--accent)]' 
          : 'border-transparent hover:bg-[color:var(--glass-bg)] hover:border-[color:var(--glass-border)]'
      }`}
    >
      {/* Icon container - only show if icon exists */}
      {icon && (
        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 ${
          isActive 
            ? 'bg-[color:var(--accent)] text-white sidebar-icon-glow' 
            : 'bg-[color:var(--glass-bg)] text-[color:var(--muted)] group-hover:text-[color:var(--accent)] group-hover:bg-[color:var(--accent-muted)]'
        }`}>
          {icon}
        </div>
      )}
      
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className={`font-semibold text-sm transition-colors ${
          isActive 
            ? 'text-[color:var(--accent)]' 
            : 'text-[color:var(--foreground)] group-hover:text-[color:var(--accent)]'
        }`}>
          {title}
        </div>
        <div className={`text-xs opacity-70 truncate ${
          isActive 
            ? 'text-[color:var(--accent)]' 
            : 'text-[color:var(--muted)]'
        }`}>
          {description}
        </div>
      </div>

      {/* Active indicator */}
      <div className={`absolute inset-y-0 left-0 w-1 bg-[color:var(--accent)] rounded-r-full transition-opacity duration-200 ${
        isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
      }`}></div>
    </Link>
  );
}
