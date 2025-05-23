import React from "react";
import { format } from "date-fns";
import { MapPin, Clock } from "lucide-react";

interface EventItemProps {
  id: number;
  title: string;
  description: string;
  date: Date;
  startTime?: string;
  endTime?: string;
  location?: string;
  type: "event" | "exam";
}

const EventItem: React.FC<EventItemProps> = ({
  title,
  description,
  date,
  startTime,
  endTime,
  location,
  type,
}) => {
  const month = format(new Date(date), "MMM").toUpperCase();
  const day = format(new Date(date), "d");
  
  const timeDisplay = startTime && endTime 
    ? `${startTime} - ${endTime}` 
    : startTime 
    ? `Starts at ${startTime}` 
    : "All day";

  return (
    <div className="bg-white rounded-lg p-3 shadow-sm">
      <div className="flex">
        <div className="mr-3 text-center">
          <div className={`text-sm font-bold px-2 py-1 rounded-t ${type === 'event' ? 'bg-blue-100 text-primary' : 'bg-yellow-100 text-yellow-800'}`}>
            {month}
          </div>
          <div className={`text-xl font-bold px-2 py-1 rounded-b ${type === 'event' ? 'bg-blue-50' : 'bg-yellow-50'}`}>
            {day}
          </div>
        </div>
        <div>
          <h4 className="font-medium">{title}</h4>
          <p className="text-sm text-gray-600 mb-1">{description}</p>
          <div className="flex items-center text-xs text-gray-500">
            <Clock size={12} className="mr-1" />
            <span>{timeDisplay}</span>
            {location && (
              <>
                <MapPin size={12} className="ml-3 mr-1" />
                <span>{location}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventItem;
