import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  if (session?.user?.id) {
    redirect("/admin");
  }
  const params = await searchParams;
  return <AdminLoginForm callbackUrl={params.callbackUrl ?? "/admin"} />;
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  return (
    <main className="min-h-screen bg-cream flex flex-col items-center justify-center px-5 py-12">
      <Link href="/" className="mb-8">
        <Image
          src="/images/chinova-logo.png"
          alt="Chinova Psychiatry & Wellness"
          width={299}
          height={88}
          className="h-14 w-auto object-contain mix-blend-multiply"
        />
      </Link>
      <Suspense fallback={<div className="h-80 w-full max-w-md rounded-2xl bg-sage/50 animate-pulse" />}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
