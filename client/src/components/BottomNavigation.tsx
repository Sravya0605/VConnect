import React from "react";
import { Link, useLocation } from "wouter";
import { Megaphone, Newspaper, Users, Calendar, User } from "lucide-react";

const BottomNavigation: React.FC = () => {
  const [location] = useLocation();

  return (
    <nav className="bottom-nav fixed bottom-0 z-50 w-full max-w-[480px] bg-white flex justify-around px-2 py-2 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
      <Link href="/feed">
        <div className={`nav-item flex flex-col items-center text-xs ${location === "/feed" ? "text-primary" : "text-gray-500"}`}>
          <Newspaper size={20} />
          <span>Feed</span>
        </div>
      </Link>
      <Link href="/announcements">
        <div className={`nav-item flex flex-col items-center text-xs ${location === "/announcements" ? "text-primary" : "text-gray-500"}`}>
          <Megaphone size={20} />
          <span>Announcements</span>
        </div>
      </Link>
      <Link href="/groups">
        <div className={`nav-item flex flex-col items-center text-xs ${location.startsWith("/groups") ? "text-primary" : "text-gray-500"}`}>
          <Users size={20} />
          <span>Groups</span>
        </div>
      </Link>
      <Link href="/events">
        <div className={`nav-item flex flex-col items-center text-xs ${location === "/events" ? "text-primary" : "text-gray-500"}`}>
          <Calendar size={20} />
          <span>Events</span>
        </div>
      </Link>
      <Link href="/profile">
        <div className={`nav-item flex flex-col items-center text-xs ${location === "/profile" ? "text-primary" : "text-gray-500"}`}>
          <User size={20} />
          <span>Profile</span>
        </div>
      </Link>
    </nav>
  );
};

export default BottomNavigation;
