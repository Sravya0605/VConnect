import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import BottomNavigation from "@/components/BottomNavigation";
import AnnouncementForm from "@/components/announcements/AnnouncementForm";
import AnnouncementItem from "@/components/announcements/AnnouncementItem";
import { useAuthContext } from "@/components/AuthProvider";
import { canPostAnnouncements } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Announcements: React.FC = () => {
  const { user, logout } = useAuthContext();

  const { data: announcements, isLoading } = useQuery({
    queryKey: ["/api/announcements"],
  });

  return (
    <div className="app-container bg-white min-h-screen flex flex-col">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">VConnect</h1>
          <div className="flex items-center">
            <Badge variant="outline" className="text-xs bg-white text-primary px-2 py-1 rounded-full mr-2">
              {user?.role === 'faculty' ? 'Faculty' : user?.role === 'clubLeader' ? 'Club Leader' : 'Student'}
            </Badge>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => logout()}
              className="text-sm bg-secondary px-3 py-1 rounded"
            >
              Logout
            </Button>
          </div>
        </div>
        <h2 className="mt-2 text-lg font-medium">Announcements</h2>
      </header>

      <div className="content-area bg-accent overflow-y-auto pb-16">
        {/* Faculty/Club Leader Post Form */}
        {canPostAnnouncements(user) && <AnnouncementForm />}

        {/* Announcements List */}
        <div className="announcements-list p-4 space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : announcements?.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No announcements yet.
            </div>
          ) : (
            announcements?.map((announcement: any) => (
              <AnnouncementItem
                key={announcement.id}
                id={announcement.id}
                userName={announcement.userName}
                userRole={announcement.userRole}
                content={announcement.content}
                createdAt={announcement.createdAt}
                department={announcement.department || "General"}
              />
            ))
          )}
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Announcements;
