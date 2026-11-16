"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock } from "lucide-react";
import { Button, Card, Input } from "@/components/ui";

export function AdminLoginForm({ callbackUrl }: { callbackUrl: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password, or too many attempts.");
        setLoading(false);
        return;
      }

      router.push(callbackUrl || "/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  };

  return (
    <Card hoverable={false} className="w-full max-w-md p-7 sm:p-9">
      <div className="mb-6 text-center">
        <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center mx-auto mb-3">
          <Lock className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>
        <h1 className="font-serif text-[28px] text-forest-deep font-normal">
          Practice Admin
        </h1>
        <p className="text-[13px] text-ink-muted mt-1">
          Sign in to manage requests, messages, and practice content.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-crisis-border bg-crisis-bg p-3.5 text-[13px] text-crisis-ink"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          label="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@chinovapsychiatry.example"
          required
          autoComplete="email"
        />
        <Input
          type="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          autoComplete="current-password"
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={loading}
          className="w-full mt-2"
        >
          {loading ? "Signing in..." : "Sign In"}
        </Button>
      </form>
    </Card>
  );
}
