import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getAdminUserByEmail } from "@/lib/db/queries";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

// Basic in-memory login throttling (max 5 failed attempts per 15 min per email)
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_WINDOW_MS = 15 * 60 * 1000;
const failedAttempts = new Map<string, number[]>();

function isThrottled(email: string): boolean {
  const now = Date.now();
  const recent = (failedAttempts.get(email) ?? []).filter(
    (t) => now - t < LOCK_WINDOW_MS
  );
  failedAttempts.set(email, recent);
  return recent.length >= MAX_FAILED_ATTEMPTS;
}

function recordFailure(email: string) {
  const now = Date.now();
  const recent = (failedAttempts.get(email) ?? []).filter(
    (t) => now - t < LOCK_WINDOW_MS
  );
  recent.push(now);
  failedAttempts.set(email, recent);
}

function clearFailures(email: string) {
  failedAttempts.delete(email);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 hours
  },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    Credentials({
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const email = parsed.data.email.toLowerCase();
        if (isThrottled(email)) {
          return null;
        }

        const user = await getAdminUserByEmail(email);
        if (!user) {
          recordFailure(email);
          return null;
        }

        const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!valid) {
          recordFailure(email);
          return null;
        }

        clearFailures(email);
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "admin";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        (session.user as { role?: string }).role = String(token.role ?? "admin");
      }
      return session;
    },
  },
});
