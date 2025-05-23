import React from "react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { UserRole } from "@shared/schema";

interface AnnouncementItemProps {
  id: number;
  userName: string;
  userRole: string;
  content: string;
  createdAt: Date;
  department: string;
  image?: string;
}

const AnnouncementItem: React.FC<AnnouncementItemProps> = ({
  userName,
  userRole,
  content,
  createdAt,
  department,
  image,
}) => {
  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="flex items-center mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white mr-3 ${userRole === UserRole.FACULTY ? 'bg-primary' : 'bg-yellow-500'}`}>
          {userRole === UserRole.FACULTY ? (
            <UserIcon />
          ) : (
            <GroupsIcon />
          )}
        </div>
        <div>
          <h3 className="font-medium">{userName}</h3>
          <div className="flex items-center">
            <Badge 
              variant="outline" 
              className={`text-xs mr-2 ${
                userRole === UserRole.FACULTY 
                  ? 'bg-blue-100 text-primary hover:bg-blue-100' 
                  : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
              }`}
            >
              {userRole === UserRole.FACULTY ? 'Faculty' : 'Club Leader'}
            </Badge>
            <span className="text-xs text-gray-500">{timeAgo}</span>
          </div>
        </div>
      </div>
      <div className="announcement-content">
        <p className="text-gray-800 mb-3">{content}</p>
        
        {image && (
          <img src={image} alt="Announcement" className="w-full h-auto rounded-lg mb-3" />
        )}
        
        <div className="flex justify-between text-sm text-gray-500">
          <span>{department}</span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementItem;

function UserIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function GroupsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
