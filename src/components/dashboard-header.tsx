"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DashboardNav, navItems } from "@/components/dashboard-nav";
import { user } from "@/lib/placeholder-data";
import { Settings, User, Menu } from "lucide-react";
import React from "react";
import { Logo } from "./icons";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
        <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
                <Logo className="h-6 w-6 text-[#d4af37]" />
                <span className="text-lg font-headline font-bold hidden md:inline-block uppercase tracking-tight text-[#d4af37]">CraftSync AI</span>
            </Link>
            <DashboardNav />
        </div>

        <div className="flex items-center gap-4">
             <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Открыть меню</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0">
                    <nav className="grid gap-2 p-4 text-lg font-medium">
                    <Link
                        href="/"
                        className="flex items-center gap-4 px-2.5 text-lg font-semibold"
                    >
                        <Logo className="h-6 w-6 text-[#d4af37]" />
                        <span className="uppercase tracking-tight text-[#d4af37]">CraftSync AI</span>
                    </Link>
                    {navItems.map(item => (
                         <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                        >
                            <item.icon className="h-5 w-5" />
                            {item.title}
                        </Link>
                    ))}
                    </nav>
                </SheetContent>
            </Sheet>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                variant="outline"
                size="icon"
                className="overflow-hidden rounded-full border-primary/20"
                >
                {user.avatar && (
                    <Image
                    src={user.avatar}
                    width={36}
                    height={36}
                    alt="Avatar"
                    className="overflow-hidden rounded-full"
                    data-ai-hint="user avatar"
                    />
                )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                <Link href="/dashboard/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" /> Профиль
                </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" /> Настройки
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Выйти</DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        </div>
    </header>
  );
}
