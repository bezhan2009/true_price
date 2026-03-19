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
  Calendar,
  Clapperboard,
  LayoutGrid,
  Palette,
  Scan,
  MessageCircle,
  MoreHorizontal,
  DollarSign,
  PenTool,
  Users,
  Gift,
} from "lucide-react";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

export const navItems: NavItem[] = [
  { title: "Панель", href: "/dashboard", icon: LayoutGrid },
  { title: "Мастер цен", href: "/dashboard/pricing", icon: DollarSign },
  { title: "AI Чат", href: "/dashboard/ai-chat", icon: MessageCircle },
  { title: "Контент", href: "/dashboard/content-generator", icon: PenTool },
  { title: "Мэтчинг", href: "/dashboard/client-matching", icon: Users },
  { title: "Подарки", href: "/dashboard/gift-finder", icon: Gift },
  { title: "Портфолио", href: "/dashboard/portfolio", icon: Clapperboard },
  { title: "Профиль", href: "/dashboard/profile", icon: Palette },
  { title: "Расписание", href: "/dashboard/schedule", icon: Calendar },
  { title: "AR-просмотр", href: "/dashboard/ar-preview", icon: Scan },
];

export function DashboardNav() {
  const pathname = usePathname();
  // Показываем первые 6 элементов, остальные прячем в "Еще"
  const visibleItems = navItems.slice(0, 6);
  const hiddenItems = navItems.slice(6);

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

      {hiddenItems.length > 0 && (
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
                  className={cn("w-full cursor-pointer", pathname === item.href && "text-primary bg-primary/5")}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.title}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </nav>
  );
}
