"use client";

import Link from "next/link";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { dashboardStats, monthlyRevenue, recentActivities } from "@/lib/placeholder-data";
import { Users, DollarSign, Star, MessageSquare, Sparkles, PenTool, Gift, MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const barChartConfig = {
  revenue: {
    label: "Выручка",
    color: "hsl(var(--primary))",
  },
};

const activityIcons = {
  new_client: <Users className="h-5 w-5" />,
  new_sale: <DollarSign className="h-5 w-5" />,
  new_review: <Star className="h-5 w-5" />,
  new_message: <MessageSquare className="h-5 w-5" />,
} as const;

const aiTools = [
  { title: "AI Чат", description: "Умный бизнес-ассистент", icon: MessageCircle, href: "/dashboard/ai-chat", color: "bg-blue-500/10 text-blue-500" },
  { title: "Мастер цен", description: "Расчет прибыльности", icon: DollarSign, href: "/dashboard/pricing", color: "bg-green-500/10 text-green-500" },
  { title: "Контент", description: "Авто-генерация постов", icon: PenTool, href: "/dashboard/content-generator", color: "bg-purple-500/10 text-purple-500" },
  { title: "Подарки", description: "Умный подбор идей", icon: Gift, href: "/dashboard/gift-finder", color: "bg-orange-500/10 text-orange-500" },
  { title: "Мэтчинг", description: "Поиск партнеров", icon: Users, href: "/dashboard/client-matching", color: "bg-indigo-500/10 text-indigo-500" },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* AI Hub Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-headline font-bold">Ваш AI-инструментарий</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {aiTools.map((tool) => (
            <Link key={tool.title} href={tool.href}>
              <Card className="h-full hover:border-primary/50 transition-all hover:-translate-y-1 group">
                <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                  <div className={`p-3 rounded-full ${tool.color}`}>
                    <tool.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{tool.title}</h3>
                    <p className="text-xs text-muted-foreground">{tool.description}</p>
                  </div>
                  <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary mt-auto" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>{stat.change}</span> {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Charts */}
        <div className="lg:col-span-2 space-y-8">
             <Card>
                <CardHeader>
                    <CardTitle>Месячная выручка</CardTitle>
                    <CardDescription>
                    Ваша выручка за последние 6 месяцев.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <ChartContainer config={barChartConfig} className="h-[250px] w-full">
                    <ResponsiveContainer>
                        <BarChart data={monthlyRevenue} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis tickLine={false} axisLine={false} tickMargin={10} tickFormatter={(value) => `$${value/1000}k`} />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                        </BarChart>
                    </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
             <Card className="h-full">
                <CardHeader>
                    <CardTitle>Недавняя активность</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <div className="bg-muted p-2 rounded-full">
                                {activityIcons[activity.type as keyof typeof activityIcons]}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm">{activity.description}</p>
                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
