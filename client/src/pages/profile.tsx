import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuthContext } from "@/components/AuthProvider";
import BottomNavigation from "@/components/BottomNavigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, Briefcase, Phone, MapPin, Bell, Lock, KeyRound, LogOut } from "lucide-react";
import { UserRole } from "@shared/schema";

const Profile: React.FC = () => {
  const { user, logout } = useAuthContext();
  const [isEditMode, setIsEditMode] = useState(false);

  const { data: userGroups, isLoading } = useQuery({
    queryKey: ["/api/users/me/groups"],
    enabled: !!user,
  });

  const handleLogout = () => {
    logout();
  };

  // Helper function to get icon background color based on group type
  const getGroupIconColor = (type: string) => {
    switch (type) {
      case "Academic":
        return "bg-blue-100 text-primary";
      case "Club":
        return "bg-green-100 text-green-600";
      case "Department":
        return "bg-purple-100 text-purple-600";
      case "Event":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-red-100 text-red-600";
    }
  };

  // Helper function to render group icon based on icon name
  const renderGroupIcon = (icon: string) => {
    switch (icon) {
      case "computer":
        return <Computer size={16} />;
      case "code":
        return <Code size={16} />;
      case "groups":
        return <Users size={16} />;
      case "school":
        return <GraduationCap size={16} />;
      default:
        return <Users size={16} />;
    }
  };

  return (
    <div className="app-container bg-white min-h-screen flex flex-col">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">VConnect</h1>
          <div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditMode(!isEditMode)}
              className="text-sm bg-white text-primary px-3 py-1 rounded"
            >
              {isEditMode ? "Cancel" : "Edit"}
            </Button>
          </div>
        </div>
        <h2 className="mt-2 text-lg font-medium">Profile</h2>
      </header>

      <div className="content-area bg-accent overflow-y-auto pb-16">
        <div className="p-4">
          {/* Profile Header */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 mb-2">
              <UserIcon size={48} />
            </div>
            <h3 className="text-xl font-medium">{user?.name}</h3>
            <div className="flex items-center mt-1">
              <Badge 
                variant="outline" 
                className={
                  user?.role === UserRole.FACULTY 
                    ? "bg-blue-100 text-primary"
                    : user?.role === UserRole.CLUB_LEADER 
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-600"
                }
              >
                {user?.role === UserRole.FACULTY 
                  ? "Faculty" 
                  : user?.role === UserRole.CLUB_LEADER 
                  ? "Club Leader" 
                  : "Student"}
              </Badge>
              <span className="ml-2 text-gray-500 text-sm">ID: {user?.collegeId}</span>
            </div>
          </div>

          {/* Profile Information */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <h4 className="font-medium text-primary mb-3">Personal Information</h4>
            
            <div className="space-y-3">
              <div className="flex">
                <Mail className="text-gray-500 mr-3" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p>{user?.email}</p>
                </div>
              </div>
              
              {user?.department && (
                <div className="flex">
                  <Briefcase className="text-gray-500 mr-3" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Department</p>
                    <p>{user.department}</p>
                  </div>
                </div>
              )}
              
              {user?.contact && (
                <div className="flex">
                  <Phone className="text-gray-500 mr-3" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Contact</p>
                    <p>{user.contact}</p>
                  </div>
                </div>
              )}
              
              {user?.office && (
                <div className="flex">
                  <MapPin className="text-gray-500 mr-3" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Office</p>
                    <p>{user.office}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Associated Groups */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
            <h4 className="font-medium text-primary mb-3">My Groups</h4>
            
            {isLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : userGroups?.length === 0 ? (
              <p className="text-gray-500 text-center py-2">You are not a member of any groups yet.</p>
            ) : (
              <div className="space-y-2">
                {userGroups?.map((userGroup: any) => (
                  <div key={userGroup.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${getGroupIconColor(userGroup.group.type)}`}>
                        {renderGroupIcon(userGroup.group.icon)}
                      </div>
                      <span>{userGroup.group.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{userGroup.group.type}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            <h4 className="font-medium text-primary mb-3">Account Settings</h4>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center">
                  <Bell className="text-gray-500 mr-2" size={20} />
                  <span>Notification Preferences</span>
                </div>
                <ChevronRightIcon className="text-gray-400" size={20} />
              </div>
              
              <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center">
                  <Lock className="text-gray-500 mr-2" size={20} />
                  <span>Privacy Settings</span>
                </div>
                <ChevronRightIcon className="text-gray-400" size={20} />
              </div>
              
              <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div className="flex items-center">
                  <KeyRound className="text-gray-500 mr-2" size={20} />
                  <span>Change Password</span>
                </div>
                <ChevronRightIcon className="text-gray-400" size={20} />
              </div>
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center p-2 hover:bg-gray-50 rounded text-red-500"
              >
                <div className="flex items-center">
                  <LogOut className="mr-2" size={20} />
                  <span>Log Out</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Profile;

// Icons
function UserIcon(props: any) {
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
      {...props}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ChevronRightIcon(props: any) {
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
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function Computer(props: any) {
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
      {...props}
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  );
}

function Code(props: any) {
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
      {...props}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function Users(props: any) {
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
      {...props}
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function GraduationCap(props: any) {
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
      {...props}
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}
