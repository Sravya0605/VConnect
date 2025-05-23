import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuthContext } from "@/components/AuthProvider";
import { Paperclip, Image, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const AnnouncementForm: React.FC = () => {
  const { user } = useAuthContext();
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest("POST", "/api/announcements", {
        content,
        userId: user?.id,
        department: user?.department || "General",
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/announcements"] });
      setContent("");
      toast({
        title: "Announcement posted",
        description: "Your announcement has been posted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to post announcement. Please try again.",
        variant: "destructive",
      });
      console.error("Failed to post announcement:", error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      mutation.mutate(content);
    }
  };

  return (
    <div className="p-4 bg-white border-b">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
            <User size={20} />
          </div>
          <div className="flex-grow">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share an announcement with your students..."
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              rows={2}
            />
            <div className="flex justify-between mt-2">
              <div>
                <Button variant="ghost" size="sm" className="text-gray-500 mr-2" type="button">
                  <Paperclip size={16} />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-500" type="button">
                  <Image size={16} />
                </Button>
              </div>
              <Button
                type="submit"
                disabled={!content.trim() || mutation.isPending}
                className="bg-primary text-white px-4 py-1 rounded-md text-sm font-medium"
              >
                {mutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post"}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AnnouncementForm;

function User(props: any) {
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
