import { useState, type ReactNode } from "react";
import Sidebar, { type PageId } from "./Sidebar";
import MobileNav from "./MobileNav";
import { Search, Bell, Sun, Moon, Menu, ChevronRight, Plus } from "lucide-react";
import { cn } from "../../lib/utils";
import type { AppUser } from "../../types";

interface AppShellProps {
  children: ReactNode;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  user: AppUser;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onNewOrder: () => void;
  pageTitle: string;
  pageBreadcrumbs?: { label: string; page?: PageId }[];
}

export default function AppShell({
  children, currentPage, onNavigate, user, theme, onToggleTheme, onNewOrder, pageTitle, pageBreadcrumbs
}: AppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={cn("flex h-full", theme === "dark" && "dark")}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={onNavigate}
        role={user.role}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 bg-[var(--background)]">
        {/* Top Bar */}
        <header className="shrink-0 h-12 flex items-center gap-3 px-4 border-b border-[var(--border)] bg-[var(--card)]">
          {/* Mobile: menu + logo */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="size-7 rounded bg-[var(--accent)] flex items-center justify-center">
              <span className="text-white text-xs font-bold">SF</span>
            </div>
          </div>

          {/* Breadcrumb (desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 text-sm flex-1">
            <span className="text-[var(--muted-foreground)]">Sarpanch Fashion Fab</span>
            <ChevronRight size={12} className="text-[var(--muted-foreground)]" />
            {pageBreadcrumbs?.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {crumb.page ? (
                  <button
                    onClick={() => onNavigate(crumb.page!)}
                    className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {crumb.label}
                  </button>
                ) : (
                  <span className="text-[var(--muted-foreground)]">{crumb.label}</span>
                )}
                {i < (pageBreadcrumbs?.length ?? 0) - 1 && <ChevronRight size={12} className="text-[var(--muted-foreground)]" />}
              </span>
            ))}
            <span className="font-medium text-[var(--foreground)]">{pageTitle}</span>
          </div>

          {/* Mobile title */}
          <span className="lg:hidden flex-1 text-sm font-semibold text-[var(--foreground)]">{pageTitle}</span>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={onNewOrder}
              className="hidden sm:flex items-center gap-1.5 h-8 px-3 bg-[var(--accent)] text-white text-xs font-medium rounded hover:bg-[var(--accent)]/90 transition-colors"
            >
              <Plus size={13} />
              New Order
            </button>
            <button
              onClick={onToggleTheme}
              className="p-2 rounded text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button className="relative p-2 rounded text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors">
              <Bell size={15} />
              <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-[var(--accent)]" />
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-[var(--border)] ml-1">
              <div className="size-7 rounded-full bg-[var(--primary)] flex items-center justify-center text-white text-xs font-semibold">
                {user.name.charAt(0)}
              </div>
              <span className="hidden md:block text-xs font-medium text-[var(--foreground)]">{user.name.split(" ")[0]}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-16 lg:pb-0">
          {children}
        </main>
      </div>

      <MobileNav currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}
