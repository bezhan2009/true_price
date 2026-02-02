"use client";

import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { upcomingAppointments } from "@/lib/placeholder-data";
import { ru } from "date-fns/locale/ru";

export default function SchedulePage() {
  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-8 lg:col-span-9">
        <Card>
            <CardContent className="p-0 sm:p-2 md:p-4">
                <Calendar
                    locale={ru}
                    mode="single"
                    selected={new Date()}
                    className="p-0 [&_td]:w-full [&_td]:h-20 [&_td_>_div]:w-full [&_td_>_div]:h-full [&_td_>_div]:justify-start [&_td_>_div]:items-start"
                />
            </CardContent>
        </Card>
      </div>
      <div className="md:col-span-4 lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Предстоящие</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((apt, index) => (
              <div key={index} className="flex gap-4">
                <div className="font-semibold text-sm w-20 shrink-0">{apt.time}</div>
                <div className="flex-1">
                  <p className="font-medium text-sm leading-tight">{apt.title}</p>
                  <Badge variant="outline" className="mt-1">{apt.duration}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
