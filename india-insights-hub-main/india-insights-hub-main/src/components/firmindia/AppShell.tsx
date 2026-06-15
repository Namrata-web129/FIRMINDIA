import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Activity, ShieldCheck } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "sonner";
import { AppSidebar } from "@/components/firmindia/AppSidebar";
import { getSession, getRecentQuestions, type Session } from "@/lib/firmindia-auth";
import logoUrl from "@/assets/resiliindia-logo.png";

interface Props {
  title: string;
  children: ReactNode;
}

export function AppShell({ title, children }: Props) {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      navigate({ to: "/auth" });
      return;
    }
    setSession(s);
    setRecent(getRecentQuestions());
    setAuthChecked(true);
  }, [navigate]);

  if (!authChecked) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Toaster position="top-right" richColors />
      <div className="flex min-h-screen w-full">
        <AppSidebar
          recent={recent}
          onPickRecent={(q) => navigate({ to: "/workspace", search: { q } })}
          session={session}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border/60 bg-background/85 px-4 backdrop-blur">
            <SidebarTrigger />
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 flex-1">
              <div className="min-w-0 flex items-center gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/10 p-0.5">
                  <img src={logoUrl} alt="" className="h-full w-full object-contain" width={28} height={28} />
                </span>
                <h1 className="truncate text-sm font-semibold">Bharat Resilience Intelligence · {title}</h1>
                <Badge variant="outline" className="hidden sm:inline-flex text-[10px]">v1.0</Badge>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Badge variant="secondary" className="gap-1 text-[10px]">
                  <Activity className="h-3 w-3 text-emerald-500" /> Live
                </Badge>
                <Badge variant="secondary" className="hidden md:inline-flex gap-1 text-[10px]">
                  <ShieldCheck className="h-3 w-3 text-emerald-500" /> Secure
                </Badge>
              </div>
            </div>
          </header>
          <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-8 xl:px-12">{children}</main>
          <footer className="border-t border-border/60 px-6 py-4 text-center text-xs text-muted-foreground">
            Bharat Resilience Intelligence © {new Date().getFullYear()} — AI-Powered Economic Resilience, Policy Intelligence &amp; Supply Chain Analytics
          </footer>
        </div>
      </div>
    </SidebarProvider>
  );
}

export type { Session };
