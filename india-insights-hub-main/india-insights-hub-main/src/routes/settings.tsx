import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/firmindia/AppShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, LogOut } from "lucide-react";
import { getSession, logout } from "@/lib/firmindia-auth";
import { AGENTS } from "@/lib/firmindia-mock";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Bharat Resilience Intelligence" },
      { name: "description", content: "Manage your BRI account and view agent roster." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const navigate = useNavigate();
  const session = getSession();

  function onLogout() {
    logout();
    navigate({ to: "/auth" });
  }

  return (
    <AppShell title="Settings">
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-sm text-muted-foreground">Manage your Bharat Resilience Intelligence account.</p>
        </div>
        {session && (
          <Card className="p-5">
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Account</p>
            <div className="mt-2 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-teal-500 to-blue-600 text-lg font-bold text-white">
                {session.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold">{session.name}</p>
                <p className="text-xs text-muted-foreground">{session.email}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={onLogout}><LogOut className="h-3.5 w-3.5" /> Sign out</Button>
            </div>
          </Card>
        )}
        <Card className="p-5">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Agent Roster</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {AGENTS.map((a) => (
              <li key={a.name} className="flex items-center justify-between rounded-md border border-border/60 px-3 py-2 text-sm">
                <span className="flex items-center gap-2"><Bot className="h-3.5 w-3.5 text-muted-foreground" /> {a.name}</span>
                <Badge variant="outline" className="text-[10px]">{a.status === "offline" ? "OFFLINE" : "ONLINE"}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </AppShell>
  );
}
