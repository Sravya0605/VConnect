import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Search, Plus } from "lucide-react";
import { Link } from "wouter";
import BottomNavigation from "@/components/BottomNavigation";
import GroupItem from "@/components/groups/GroupItem";
import { useAuthContext } from "@/components/AuthProvider";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type GroupType = "All" | "Academic" | "Club" | "Department" | "Event";

const Groups: React.FC = () => {
  const { user } = useAuthContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<GroupType>("All");

  const { data: groups, isLoading } = useQuery({
    queryKey: ["/api/groups"],
  }) as { data: any[], isLoading: boolean };

  const filteredGroups = React.useMemo(() => {
    if (!groups || !Array.isArray(groups)) return [];

    return groups.filter((group: any) => {
      const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === "All" || group.type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [groups, searchTerm, selectedType]);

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
        <div className="flex justify-between items-center mt-2">
          <h2 className="text-lg font-medium">Groups</h2>
          {(user?.role === 'faculty' || user?.role === 'clubLeader') && (
            <Link href="/create-group">
              <Button variant="outline" size="sm" className="bg-white text-primary hover:bg-white/90">
                <Plus className="h-4 w-4 mr-1" /> Create Group
              </Button>
            </Link>
          )}
        </div>
      </header>

      <div className="content-area bg-accent overflow-y-auto pb-16">
        {/* Group Selection */}
        <div className="p-4 bg-white border-b">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <Input
              type="text"
              className="w-full pl-10 pr-4 py-2"
              placeholder="Search groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="mt-4 flex overflow-x-auto pb-2 space-x-2">
            <Button
              variant={selectedType === "All" ? "default" : "secondary"}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
                selectedType === "All" ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
              }`}
              onClick={() => setSelectedType("All")}
            >
              All Groups
            </Button>
            <Button
              variant={selectedType === "Academic" ? "default" : "secondary"}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
                selectedType === "Academic" ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
              }`}
              onClick={() => setSelectedType("Academic")}
            >
              Academic
            </Button>
            <Button
              variant={selectedType === "Club" ? "default" : "secondary"}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
                selectedType === "Club" ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
              }`}
              onClick={() => setSelectedType("Club")}
            >
              Clubs
            </Button>
            <Button
              variant={selectedType === "Department" ? "default" : "secondary"}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
                selectedType === "Department" ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
              }`}
              onClick={() => setSelectedType("Department")}
            >
              Department
            </Button>
            <Button
              variant={selectedType === "Event" ? "default" : "secondary"}
              className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
                selectedType === "Event" ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
              }`}
              onClick={() => setSelectedType("Event")}
            >
              Events
            </Button>
          </div>
        </div>

        {/* Available Groups */}
        <div className="p-4 space-y-3">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredGroups.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No groups found matching your search.
            </div>
          ) : (
            filteredGroups.map((group: any) => (
              <GroupItem key={group.id} group={group} />
            ))
          )}
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Groups;
