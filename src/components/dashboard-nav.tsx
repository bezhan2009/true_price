"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Bot,
  Calendar,
  Clapperboard,
  DollarSign,
  LayoutGrid,
  Palette,
  Scan,
  Users,
} from "lucide-react";
import type { NavItem } from "@/lib/types";
import { Logo } from "./icons";

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { title: "Profile", href: "/dashboard/profile", icon: Palette },
  { title: "Portfolio", href: "/dashboard/portfolio", icon: Clapperboard },
  { title: "Content Gen", href: "/dashboard/content-generator", icon: Bot },
  { title: "Pricing", href: "/dashboard/pricing", icon: DollarSign },
  { title: "Client Matching", href: "/dashboard/client-matching", icon: Users },
  { title: "Schedule", href: "/dashboard/schedule", icon: Calendar },
  { title: "AR Preview", href: "/dashboard/ar-preview", icon: Scan },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.title}>
          <Link href={item.href}>
            <SidebarMenuButton
              isActive={pathname === item.href}
              tooltip={{ children: item.title }}
            >
              <item.icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export function DashboardNavHeader() {
    return (
        <div
        data-sidebar="header"
        className="flex h-16 items-center gap-2 p-2"
      >
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-md bg-sidebar-primary p-2 text-sm font-medium text-sidebar-primary-foreground outline-none ring-sidebar-ring focus-visible:ring-2"
        >
          <Logo />
          <span className="truncate">CraftSync AI</span>
        </Link>
      </div>
    )
}
