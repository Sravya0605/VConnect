import React from "react";
import { format } from "date-fns";
import { UserRole } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { useAuthContext } from "@/components/AuthProvider";

interface ChatMessageProps {
  id: number;
  userId: number;
  userName: string;
  userRole: string;
  content: string;
  createdAt: Date;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  userId,
  userName,
  userRole,
  content,
  createdAt,
}) => {
  const { user } = useAuthContext();
  const isCurrentUser = user?.id === userId;
  const messageTime = format(new Date(createdAt), "h:mm a");

  return (
    <div className={`chat-bubble ${isCurrentUser ? "outgoing" : "incoming"}`}>
      <div className={`flex items-center ${isCurrentUser ? "justify-end" : ""} mb-1`}>
        {!isCurrentUser && <span className="font-medium text-sm">{userName}</span>}
        <span className="text-xs text-gray-500 ml-2">{messageTime}</span>
        {!isCurrentUser && userRole !== UserRole.STUDENT && (
          <Badge
            variant="outline"
            className={`ml-2 text-xs ${
              userRole === UserRole.FACULTY
                ? "bg-blue-100 text-primary hover:bg-blue-100"
                : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
            }`}
          >
            {userRole === UserRole.FACULTY ? "Faculty" : "Club Leader"}
          </Badge>
        )}
        {isCurrentUser && <span className="font-medium text-sm">You</span>}
      </div>
      <p>{content}</p>
    </div>
  );
};

export default ChatMessage;
