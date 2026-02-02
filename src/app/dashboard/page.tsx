"use client";

import { Bar, BarChart, CartesianGrid, Pie, PieChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { dashboardStats, monthlyRevenue, clientSources, profileViews, recentActivities } from "@/lib/placeholder-data";
import { Users, DollarSign, Star, MessageSquare } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const barChartConfig = {
  revenue: {
    label: "Выручка",
    color: "hsl(var(--primary))",
  },
};

const lineChartConfig = {
    views: {
        label: "Просмотры",
        color: "hsl(var(--primary))",
    }
}

const pieChartConfig = {
    clients: {
        label: "Клиенты"
    },
    ...Object.fromEntries(clientSources.map(source => [source.source, { label: source.source, color: source.fill }]))
}

const activityIcons = {
  new_client: <Users className="h-5 w-5" />,
  new_sale: <DollarSign className="h-5 w-5" />,
  new_review: <Star className="h-5 w-5" />,
  new_message: <MessageSquare className="h-5 w-5" />,
} as const;

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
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
             <Card>
                <CardHeader>
                    <CardTitle>Просмотры профиля</CardTitle>
                    <CardDescription>
                        Просмотры вашего профиля за последнюю неделю.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <ChartContainer config={lineChartConfig} className="h-[250px] w-full">
                        <ResponsiveContainer>
                            <LineChart data={profileViews} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid vertical={false} />
                                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} />
                                <YAxis tickLine={false} axisLine={false} tickMargin={10} />
                                <Tooltip
                                    cursor={false}
                                    content={<ChartTooltipContent indicator="dot" />}
                                />
                                <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Источники клиентов</CardTitle>
                    <CardDescription>
                    Откуда приходят ваши новые клиенты.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer
                    config={pieChartConfig}
                    className="mx-auto aspect-square h-[250px]"
                    >
                    <ResponsiveContainer>
                        <PieChart>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={clientSources}
                            dataKey="clients"
                            nameKey="source"
                            innerRadius={60}
                            strokeWidth={5}
                        />
                        <ChartLegend
                            content={<ChartLegendContent nameKey="source" />}
                            className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                        />
                        </PieChart>
                    </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
             <Card>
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
