import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import BottomNavigation from "@/components/BottomNavigation";
import FeedItem from "@/components/feed/FeedItem";
import { useAuthContext } from "@/components/AuthProvider";
import { Badge } from "@/components/ui/badge";

const Feed: React.FC = () => {
  const { user } = useAuthContext();

  const { data: feedItems, isLoading } = useQuery({
    queryKey: ["/api/feed"],
  });

  // Group feed items by category
  const feedByCategory = React.useMemo(() => {
    if (!feedItems) return {};

    return feedItems.reduce((acc: Record<string, any[]>, item: any) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});
  }, [feedItems]);

  const featuredPost = React.useMemo(() => {
    if (!feedItems) return null;
    return feedItems.find((item: any) => item.featured);
  }, [feedItems]);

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
        <h2 className="mt-2 text-lg font-medium">Feed</h2>
      </header>

      <div className="content-area bg-accent overflow-y-auto pb-16">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {/* Standard feed categories */}
            {Object.entries(feedByCategory)
              .filter(([category]) => category !== "Featured Post")
              .map(([category, items]) => (
                <div key={category} className="bg-white rounded-lg shadow-sm p-4">
                  <h3 className="font-medium text-primary border-b pb-2 mb-3">{category}</h3>
                  <div className="space-y-3">
                    {items.map((item: any) => (
                      <FeedItem
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        content={item.content}
                        category={item.category}
                        icon={item.icon}
                        postedBy={item.postedBy}
                        postedAt={item.postedAt}
                        featured={item.featured}
                      />
                    ))}
                  </div>
                </div>
              ))}

            {/* Featured post */}
            {featuredPost && (
              <FeedItem
                id={featuredPost.id}
                title={featuredPost.title}
                content={featuredPost.content}
                category={featuredPost.category}
                icon={featuredPost.icon}
                postedBy={featuredPost.postedBy}
                postedAt={featuredPost.postedAt}
                featured={featuredPost.featured}
                image="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450"
              />
            )}
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
};

export default Feed;
