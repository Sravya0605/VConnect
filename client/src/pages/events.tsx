import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, isEqual, isSameMonth, isToday } from "date-fns";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import BottomNavigation from "@/components/BottomNavigation";
import { Calendar } from "@/components/ui/calendar";
import EventItem from "@/components/events/EventItem";
import { useAuthContext } from "@/components/AuthProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Events: React.FC = () => {
  const { user } = useAuthContext();
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const { data: events, isLoading } = useQuery({
    queryKey: ["/api/events"],
  });

  const mappedEvents = React.useMemo(() => {
    if (!events) return [];

    return events.map((event: any) => ({
      id: event.id,
      title: event.title,
      description: event.description,
      date: new Date(event.date),
      startTime: event.startTime,
      endTime: event.endTime,
      location: event.location,
      type: event.type,
    }));
  }, [events]);

  const calendarEvents = React.useMemo(() => {
    return mappedEvents.map((event: any) => ({
      date: event.date,
      type: event.type,
    }));
  }, [mappedEvents]);

  const upcomingEvents = React.useMemo(() => {
    if (!selectedDate) return [];

    return mappedEvents
      .filter((event: any) => isEqual(
        new Date(event.date).setHours(0, 0, 0, 0),
        new Date(selectedDate).setHours(0, 0, 0, 0)
      ))
      .sort((a: any, b: any) => {
        if (a.type === "exam" && b.type !== "exam") return -1;
        if (a.type !== "exam" && b.type === "exam") return 1;
        return 0;
      });
  }, [mappedEvents, selectedDate]);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  return (
    <div className="app-container bg-white min-h-screen flex flex-col">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">VConnect</h1>
          <div>
            <Badge variant="outline" className="text-xs bg-white text-primary px-2 py-1 rounded-full">
              {user?.role === 'faculty' ? 'Faculty' : user?.role === 'clubLeader' ? 'Club Leader' : 'Student'}
            </Badge>
          </div>
        </div>
        <h2 className="mt-2 text-lg font-medium">Events Calendar</h2>
      </header>

      <div className="content-area bg-accent overflow-y-auto pb-16">
        <div className="p-4">
          {/* Month Navigation */}
          <div className="flex justify-between items-center mb-4">
            <Button variant="ghost" onClick={prevMonth} className="text-gray-600">
              <ChevronLeft size={20} />
            </Button>
            <h3 className="font-medium text-lg">
              {format(currentMonth, "MMMM yyyy")}
            </h3>
            <Button variant="ghost" onClick={nextMonth} className="text-gray-600">
              <ChevronRight size={20} />
            </Button>
          </div>

          {/* Calendar */}
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              month={currentMonth}
              onMonthChange={setCurrentMonth}
              className="rounded-md border shadow-sm"
              events={calendarEvents}
            />
          )}

          {/* Legend */}
          <div className="flex justify-center space-x-4 my-6">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-100 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Event</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-yellow-100 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Exam</span>
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <h3 className="font-medium text-lg mb-4">
              {isEqual(
                new Date(selectedDate || new Date()).setHours(0, 0, 0, 0),
                new Date().setHours(0, 0, 0, 0)
              )
                ? "Today's Events"
                : `Events on ${format(selectedDate || new Date(), "MMM d, yyyy")}`}
            </h3>

            <div className="space-y-3">
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-4 text-gray-500">
                  No events scheduled for this day.
                </div>
              ) : (
                upcomingEvents.map((event: any) => (
                  <EventItem
                    key={event.id}
                    id={event.id}
                    title={event.title}
                    description={event.description}
                    date={event.date}
                    startTime={event.startTime}
                    endTime={event.endTime}
                    location={event.location}
                    type={event.type}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Events;
