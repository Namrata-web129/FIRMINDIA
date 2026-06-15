import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Loader2, Shield, Sparkles } from "lucide-react";
import { toast, Toaster } from "sonner";
import { getSession, login, signup } from "@/lib/firmindia-auth";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in · Bharat Resilience Intelligence" },
      { name: "description", content: "Sign in or create an account to access the BRI multi-agent intelligence platform." },

    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (getSession()) navigate({ to: "/dashboard" });
  }, [navigate]);

  async function handle(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      let session;
      if (mode === "signup") {
        if (!name.trim()) throw new Error("Please enter your name.");
        if (!email.trim()) throw new Error("Please enter your email.");
        if (password.length < 4) throw new Error("Password must be at least 4 characters.");
        session = await signup(name, email, password);
        if (session.uid.startsWith("local-")) {
          toast.info("Running in Local Demo Mode (Firebase unconfigured).");
        } else {
          toast.success("Account created successfully!");
        }
      } else {
        session = await login(email, password);
        if (session.uid.startsWith("local-")) {
          toast.info("Running in Local Demo Mode (Firebase unconfigured).");
        } else {
          toast.success("Welcome back!");
        }
      }
      navigate({ to: "/dashboard" });
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main
      className="relative flex min-h-screen w-full items-center justify-center px-4 py-10 text-white"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.07 258) 0%, oklch(0.18 0.06 260) 55%, oklch(0.14 0.05 262) 100%)",
      }}
    >
      <Toaster position="top-right" richColors />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, oklch(0.7 0.2 230 / .3) 0, transparent 45%), radial-gradient(circle at 80% 80%, oklch(0.6 0.2 280 / .25) 0, transparent 45%)",
        }}
      />
      <div className="relative z-10 w-full max-w-md">
        <Link to="/" className="mb-4 inline-flex items-center gap-1 text-xs text-white/60 hover:text-white">
          <ArrowLeft className="h-3 w-3" /> Back to welcome
        </Link>

        <Card className="border border-white/10 bg-white/[0.04] p-6 text-white shadow-2xl backdrop-blur-xl">
          <div className="mb-5 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 shadow-lg shadow-teal-500/30">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-white">Bharat Resilience Intelligence</h1>
              <p className="text-xs text-white/60">Sign in to access the BRI platform</p>

            </div>
          </div>

          <Tabs value={mode} onValueChange={(v) => setMode(v as "login" | "signup")}>
            <TabsList className="grid w-full grid-cols-2 bg-white/5">
              <TabsTrigger value="login">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <form onSubmit={handle} className="mt-5 space-y-4">
              <TabsContent value="signup" className="m-0 space-y-4">
                <Field label="Name">
                  <Input
                    autoFocus={mode === "signup"}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="border-white/15 bg-white/5 text-white placeholder:text-white/40"
                  />
                </Field>
              </TabsContent>
              <Field label="Email">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="border-white/15 bg-white/5 text-white placeholder:text-white/40"
                  required
                />
              </Field>
              <Field label="Password">
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="border-white/15 bg-white/5 text-white placeholder:text-white/40"
                  required
                />
              </Field>

              <Button
                type="submit"
                size="lg"
                disabled={busy}
                className="w-full gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-400 hover:to-indigo-500"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {mode === "signup" ? "Create account" : "Sign in"}
              </Button>

              <p className="text-center text-[11px] text-white/50">
                Local storage authentication · demo only
              </p>
            </form>
          </Tabs>
        </Card>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-white/70">{label}</Label>
      {children}
    </div>
  );
}
