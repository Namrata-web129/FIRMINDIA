import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  BarChart3,
  Bot,
  BrainCircuit,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  FileText,
  Info,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";
import { AGENTS, type AgentStatus } from "@/lib/firmindia-mock";
import { logout, type Session } from "@/lib/firmindia-auth";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import logoUrl from "@/assets/resiliindia-logo.png";

interface Props {
  recent: string[];
  onPickRecent: (q: string) => void;
  session: Session | null;
}

const NAV = [
  { to: "/dashboard", title: "Dashboard", icon: LayoutDashboard },
  { to: "/workspace", title: "AI Workspace", icon: BrainCircuit },
  { to: "/analytics", title: "Analytics", icon: BarChart3 },
  { to: "/reports", title: "Reports", icon: FileText },
  { to: "/about", title: "About Platform", icon: Info },
  { to: "/settings", title: "Settings", icon: Settings },
] as const;

function statusDot(s: AgentStatus) {
  if (s === "online") return "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.8)]";
  if (s === "processing") return "bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,.8)]";
  return "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,.7)]";
}

export function AppSidebar({ recent, onPickRecent, session }: Props) {
  const { toggleSidebar, state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  function handleLogout() {
    logout();
    navigate({ to: "/auth" });
  }

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-white/5"
      style={
        {
          "--sidebar-width": "17rem",
          background:
            "linear-gradient(180deg, oklch(0.22 0.07 240) 0%, oklch(0.18 0.06 220) 55%, oklch(0.14 0.05 210) 100%)",
        } as React.CSSProperties
      }
    >
      <SidebarHeader className="border-b border-white/5 px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/10 p-1 shadow-lg shadow-blue-500/20">
            <img src={logoUrl} alt="BRI" className="h-full w-full object-contain" width={40} height={40} />
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold tracking-tight text-white">BHARAT RESILIENCE</p>
              <p className="truncate text-[10px] text-white/50">Intelligence Platform · BRI</p>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="ml-auto grid h-7 w-7 shrink-0 place-items-center rounded-md text-white/60 transition hover:bg-white/10 hover:text-white"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
          </button>
        </div>
      </SidebarHeader>

      <SidebarContent className="text-white/80">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-wider text-white/40">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV.map((n) => {
                const isActive = pathname === n.to || pathname.startsWith(n.to + "/");
                const Icon = n.icon;
                return (
                  <SidebarMenuItem key={n.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className="group relative gap-2 text-white/75 transition-all hover:translate-x-0.5 hover:bg-white/10 hover:text-white data-[active=true]:bg-gradient-to-r data-[active=true]:from-teal-500/30 data-[active=true]:to-blue-500/5 data-[active=true]:text-white"
                    >
                      <Link to={n.to}>
                        {isActive && (
                          <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r bg-teal-400" />
                        )}
                        <Icon className="h-4 w-4" />
                        <span className="text-[13px]">{n.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-wider text-white/40">
            Agent Status
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <ul className="space-y-0.5 px-2">
              {AGENTS.map((a) => (
                <li
                  key={a.name}
                  className="group flex items-center justify-between rounded-md px-2 py-1.5 text-[11px] text-white/70 transition hover:bg-white/5"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Bot className="h-3.5 w-3.5 shrink-0 text-white/50" />
                    {!collapsed && <span className="truncate">{a.name}</span>}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${statusDot(a.status)}`} />
                    {!collapsed && (
                      <span className="text-[9px] uppercase tracking-wider text-white/40">
                        {a.status === "offline" ? "OFFLINE" : "ONLINE"}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-[10px] uppercase tracking-wider text-white/40">
              Recent Questions
            </SidebarGroupLabel>
            <SidebarGroupContent>
              {recent.length === 0 ? (
                <div className="mx-2 rounded-lg border border-white/5 bg-white/[0.03] p-3 text-[11px] text-white/50">
                  <Clock className="mb-1 h-3 w-3" />
                  No questions yet. Visit AI Workspace.
                </div>
              ) : (
                <ul className="space-y-1 px-2">
                  {recent.slice(0, 6).map((q) => (
                    <li key={q}>
                      <button
                        onClick={() => onPickRecent(q)}
                        className="w-full rounded-md border border-white/5 bg-white/[0.03] px-2 py-1.5 text-left text-[11px] leading-snug text-white/70 transition hover:-translate-y-0.5 hover:border-teal-400/30 hover:bg-white/[0.06] hover:text-white"
                      >
                        <Clock className="mr-1 inline h-2.5 w-2.5 text-white/40" />
                        {q}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {!collapsed && session && (
          <SidebarGroup>
            <SidebarGroupContent>
              <div className="mx-2 rounded-lg border border-white/5 bg-white/[0.04] p-3 text-[11px] text-white/70">
                <div className="mb-2 flex items-center gap-2">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-500/30 text-[11px] font-bold text-white">
                    {session.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium text-white">{session.name}</p>
                    <p className="truncate text-[10px] text-white/50">{session.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-1.5 rounded-md border border-white/10 px-2 py-1.5 text-[11px] text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <LogOut className="h-3 w-3" /> Sign out
                </button>
                <Badge variant="secondary" className="mt-2 w-full justify-center bg-white/10 text-[9px] text-white/80 hover:bg-white/15">
                  <Activity className="mr-1 h-2.5 w-2.5" /> v1.0
                </Badge>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
