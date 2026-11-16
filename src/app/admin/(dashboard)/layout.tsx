import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Skeleton } from "@/components/ui";

async function AdminAuthShell({ children }: { children: ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream text-ink">
      <AdminSidebar userEmail={session.user.email ?? "admin"} />
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cream p-8">
          <Skeleton className="h-96 w-full" />
        </div>
      }
    >
      <AdminAuthShell>{children}</AdminAuthShell>
    </Suspense>
  );
}
