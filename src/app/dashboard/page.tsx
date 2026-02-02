"use client";

import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { dashboardStats, monthlyRevenue, clientSources } from "@/lib/placeholder-data";

const barChartConfig = {
  revenue: {
    label: "Выручка",
    color: "hsl(var(--primary))",
  },
};

const pieChartConfig = {
    clients: {
        label: "Клиенты"
    },
    ...Object.fromEntries(clientSources.map(source => [source.source, { label: source.source, color: source.fill }]))
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>{stat.change}</span> {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Месячная выручка</CardTitle>
            <CardDescription>
              Ваша выручка за последние 6 месяцев.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={barChartConfig} className="h-[300px] w-full">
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
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Источники клиентов</CardTitle>
            <CardDescription>
              Откуда приходят ваши новые клиенты.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer
              config={pieChartConfig}
              className="mx-auto aspect-square h-[300px]"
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
      </div>
    </div>
  );
}
