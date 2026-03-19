import React from "react";
import { DashboardHeader } from "@/components/dashboard-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-transparent">
      <DashboardHeader />
      <main className="flex-1 overflow-auto p-4 sm:px-6 sm:py-6">
        {children}
      </main>
    </div>
  );
}
