import React from "react";
import { formatDistanceToNow } from "date-fns";

interface FeedItemProps {
  id: number;
  title?: string;
  content: string;
  category: string;
  icon: string;
  postedBy: string;
  postedAt: Date;
  featured: boolean;
  image?: string;
}

const FeedItem: React.FC<FeedItemProps> = ({
  title,
  content,
  category,
  icon,
  postedBy,
  postedAt,
  featured,
  image,
}) => {
  const timeAgo = formatDistanceToNow(new Date(postedAt), { addSuffix: true });

  // Standard feed item (without image)
  if (!featured && !image) {
    return (
      <div className="flex items-start">
        <FeedIcon icon={icon} className="text-primary mr-2 mt-0.5" />
        <div>
          <p className="text-gray-800">{content}</p>
          <p className="text-xs text-gray-500 mt-1">Posted by {postedBy} • {timeAgo}</p>
        </div>
      </div>
    );
  }

  // Featured post (with image)
  if (featured || image) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-medium text-primary">{category}</h3>
          {featured && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
              Spotlight
            </span>
          )}
        </div>
        
        {image && (
          <img src={image} alt={title || "Featured post"} className="w-full h-auto rounded-lg mb-3" />
        )}
        
        <h4 className="font-medium text-gray-800 mb-1">{title}</h4>
        <p className="text-gray-600 mb-2">{content}</p>
        <p className="text-xs text-gray-500">Posted by {postedBy} • {timeAgo}</p>
      </div>
    );
  }

  return null;
};

export default FeedItem;

interface FeedIconProps {
  icon: string;
  className?: string;
}

function FeedIcon({ icon, className = "" }: FeedIconProps) {
  const iconSize = 20;

  switch (icon) {
    case "school":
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
          className={className}
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case "event":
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
          className={className}
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "menu_book":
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
          className={className}
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      );
    case "science":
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
          className={className}
        >
          <path d="M8.25 2.95V6.5" />
          <path d="M15.75 2.95V6.5" />
          <path d="M8.25 14.5v-4" />
          <path d="M15.75 14.5v-4" />
          <path d="M20.5 6.5v.92a4 4 0 0 1-1.17 2.83L12 17.58l-7.33-7.33A4 4 0 0 1 3.5 7.42V6.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z" />
          <path d="m12 17.58-2 2-1.5-1.5" />
          <path d="m12 17.58 2 2 1.5-1.5" />
        </svg>
      );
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
          className={className}
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" x2="16" y1="21" y2="21" />
          <line x1="12" x2="12" y1="17" y2="21" />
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
          className={className}
        >
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z" />
        </svg>
      );
  }
}
