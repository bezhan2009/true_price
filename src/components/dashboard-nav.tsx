"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bot,
  Calendar,
  Clapperboard,
  DollarSign,
  LayoutGrid,
  Palette,
  Scan,
  Users,
  MoreHorizontal,
} from "lucide-react";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

export const navItems: NavItem[] = [
  { title: "Панель", href: "/dashboard", icon: LayoutGrid },
  { title: "Профиль", href: "/dashboard/profile", icon: Palette },
  { title: "Портфолио", href: "/dashboard/portfolio", icon: Clapperboard },
  { title: "Генератор", href: "/dashboard/content-generator", icon: Bot },
  { title: "Цены", href: "/dashboard/pricing", icon: DollarSign },
  { title: "Клиенты", href: "/dashboard/client-matching", icon: Users },
  { title: "Расписание", href: "/dashboard/schedule", icon: Calendar },
  { title: "AR-просмотр", href: "/dashboard/ar-preview", icon: Scan },
];

export function DashboardNav() {
  const pathname = usePathname();
  const visibleItems = navItems.slice(0, 4);
  const hiddenItems = navItems.slice(4);

  return (
    <nav className="hidden md:flex items-center h-full gap-1">
      {visibleItems.map((item) => (
        <Button
          key={item.title}
          asChild
          variant="ghost"
          className={cn(
            "h-auto rounded-md text-sm font-medium px-3 py-2",
            pathname === item.href
              ? "text-primary bg-primary/10"
              : "text-muted-foreground"
          )}
        >
          <Link href={item.href}>
            <item.icon className="mr-2 h-4 w-4" />
            {item.title}
          </Link>
        </Button>
      ))}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="h-auto rounded-md text-sm font-medium text-muted-foreground px-3 py-2"
          >
            <MoreHorizontal className="h-5 w-5 mr-2" />
            Еще
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {hiddenItems.map((item) => (
            <DropdownMenuItem key={item.title} asChild>
              <Link
                href={item.href}
                className={cn("w-full", pathname === item.href && "text-primary")}
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.title}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}

export function DashboardNavHeader() {
    return null;
}
