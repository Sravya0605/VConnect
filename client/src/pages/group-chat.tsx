import React, { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useRoute, useLocation } from "wouter";
import { ChevronLeft, Loader2, Send } from "lucide-react";
import { useAuthContext } from "@/components/AuthProvider";
import ChatMessage from "@/components/groups/ChatMessage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";

const GroupChat: React.FC = () => {
  const [, params] = useRoute<{ id: string }>("/groups/:id");
  const [, navigate] = useLocation();
  const { user } = useAuthContext();
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const groupId = params?.id ? parseInt(params.id) : null;

  const { data: group, isLoading: isGroupLoading } = useQuery({
    queryKey: [`/api/groups/${groupId}`],
    enabled: !!groupId,
  });

  const { data: messages, isLoading: areMessagesLoading } = useQuery({
    queryKey: [`/api/groups/${groupId}/messages`],
    enabled: !!groupId,
    refetchInterval: 5000, // Poll for new messages every 5 seconds
  });

  const messageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", `/api/groups/${groupId}/messages`, {
        content,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/groups/${groupId}/messages`] });
      setMessage("");
    },
  });

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && groupId) {
      messageMutation.mutate(message);
    }
  };

  if (!groupId) {
    navigate("/groups");
    return null;
  }

  const isLoading = isGroupLoading || areMessagesLoading;

  return (
    <div className="app-container bg-white min-h-screen flex flex-col">
      <header className="bg-primary text-white p-4 shadow-md">
        <div className="flex items-center">
          <Link href="/groups">
            <a className="mr-2">
              <ChevronLeft className="text-white" />
            </a>
          </Link>
          {isGroupLoading ? (
            <div className="flex items-center">
              <Loader2 className="h-6 w-6 animate-spin mr-2" />
              <div>
                <h2 className="font-medium">Loading...</h2>
              </div>
            </div>
          ) : (
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
                group?.type === "Academic" ? "bg-blue-100 text-primary" :
                group?.type === "Club" ? "bg-green-100 text-green-600" :
                group?.type === "Department" ? "bg-purple-100 text-purple-600" :
                "bg-yellow-100 text-yellow-600"
              }`}>
                <GroupIcon icon={group?.icon || "help"} />
              </div>
              <div>
                <h2 className="font-medium">{group?.name}</h2>
                <p className="text-xs opacity-80">{group?.memberCount} members</p>
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="content-area bg-gray-100 p-4 overflow-y-auto" style={{ height: "calc(100vh - 130px)" }}>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : messages?.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No messages yet. Be the first to say something!
          </div>
        ) : (
          <div className="chat-messages space-y-4">
            {messages?.map((msg: any) => (
              <ChatMessage
                key={msg.id}
                id={msg.id}
                userId={msg.userId}
                userName={msg.userName}
                userRole={msg.userRole}
                content={msg.content}
                createdAt={msg.createdAt}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="p-3 bg-white border-t fixed bottom-0 w-full max-w-[480px]">
        <form onSubmit={handleSendMessage} className="flex">
          <Input
            type="text"
            className="flex-grow rounded-r-none"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button
            type="submit"
            className="bg-primary text-white rounded-l-none"
            disabled={!message.trim() || messageMutation.isPending}
          >
            {messageMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send size={20} />}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default GroupChat;

interface GroupIconProps {
  icon: string;
}

function GroupIcon({ icon }: GroupIconProps) {
  const iconSize = 20;

  switch (icon) {
    case "computer":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" x2="16" y1="21" y2="21" />
          <line x1="12" x2="12" y1="17" y2="21" />
        </svg>
      );
    case "code":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "groups":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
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
    case "emoji_events":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    default:
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" x2="12" y1="8" y2="12" />
          <line x1="12" x2="12.01" y1="16" y2="16" />
        </svg>
      );
  }
}
