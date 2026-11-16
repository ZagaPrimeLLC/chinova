"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  CalendarCheck,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Appointments", href: "/admin/appointments", icon: CalendarCheck },
  { label: "Messages", href: "/admin/messages", icon: Mail },
  { label: "Content", href: "/admin/content", icon: FileText },
  { label: "Subscribers", href: "/admin/subscribers", icon: Users },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-forest text-cream min-h-screen border-r border-forest-soft">
        <div className="p-6 border-b border-forest-soft">
          <Link href="/admin" className="inline-block bg-cream rounded-lg px-2.5 py-1.5">
            <Image
              src="/images/chinova-logo.png"
              alt="Chinova Admin"
              width={299}
              height={88}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-gold-soft">
            Practice Portal
          </p>
        </div>

        <nav aria-label="Admin Navigation" className="flex-1 p-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors",
                  active
                    ? "bg-forest-soft text-gold-soft"
                    : "text-sage/85 hover:bg-forest-soft/60 hover:text-cream"
                )}
              >
                <item.icon className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-forest-soft space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 text-[12px] text-sage/80 hover:text-cream transition-colors px-2"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Public Site</span>
          </Link>
          <div className="px-2 text-[12px] text-sage/70 truncate">{userEmail}</div>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-[13px] font-medium text-cream bg-forest-soft/70 hover:bg-forest-soft transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile / Tablet Top Nav */}
      <header className="lg:hidden bg-forest text-cream px-4 py-3 border-b border-forest-soft">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="font-serif text-[18px]">Chinova Admin</span>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] bg-forest-soft text-cream cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
        <nav aria-label="Mobile Admin Navigation" className="flex gap-2 overflow-x-auto pb-1">
          {ADMIN_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium whitespace-nowrap",
                  active ? "bg-gold-soft text-forest-deep" : "bg-forest-soft text-cream"
                )}
              >
                <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </header>
    </>
  );
}
