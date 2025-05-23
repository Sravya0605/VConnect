import { 
  users, type User, type InsertUser, 
  announcements, type Announcement, type InsertAnnouncement,
  groups, type Group, type InsertGroup,
  groupMessages, type GroupMessage, type InsertGroupMessage,
  events, type Event, type InsertEvent,
  feedItems, type FeedItem, type InsertFeedItem,
  userGroups, type UserGroup, type InsertUserGroup,
  UserRole
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByCollegeId(collegeId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Announcements
  getAnnouncements(): Promise<(Announcement & { userName: string; userRole: string })[]>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  
  // Groups
  getGroups(): Promise<Group[]>;
  getGroup(id: number): Promise<Group | undefined>;
  createGroup(group: InsertGroup): Promise<Group>;
  
  // Group Messages
  getGroupMessages(groupId: number): Promise<(GroupMessage & { userName: string; userRole: string })[]>;
  createGroupMessage(message: InsertGroupMessage): Promise<GroupMessage>;
  
  // Events
  getEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  
  // Feed
  getFeedItems(): Promise<FeedItem[]>;
  createFeedItem(feedItem: InsertFeedItem): Promise<FeedItem>;
  
  // User-Group relationships
  getUserGroups(userId: number): Promise<(UserGroup & { group: Group })[]>;
  addUserToGroup(userGroup: InsertUserGroup): Promise<UserGroup>;
}

// Memory Storage implementation for development
export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private announcements: Map<number, Announcement>;
  private groups: Map<number, Group>;
  private groupMessages: Map<number, GroupMessage>;
  private events: Map<number, Event>;
  private feedItems: Map<number, FeedItem>;
  private userGroups: Map<number, UserGroup>;
  
  private currentUserId: number;
  private currentAnnouncementId: number;
  private currentGroupId: number;
  private currentGroupMessageId: number;
  private currentEventId: number;
  private currentFeedItemId: number;
  private currentUserGroupId: number;

  constructor() {
    this.users = new Map();
    this.announcements = new Map();
    this.groups = new Map();
    this.groupMessages = new Map();
    this.events = new Map();
    this.feedItems = new Map();
    this.userGroups = new Map();
    
    this.currentUserId = 1;
    this.currentAnnouncementId = 1;
    this.currentGroupId = 1;
    this.currentGroupMessageId = 1;
    this.currentEventId = 1;
    this.currentFeedItemId = 1;
    this.currentUserGroupId = 1;
    
    // Initialize with some default groups
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default groups
    const defaultGroups: InsertGroup[] = [
      { name: "CS101 Discussion", description: "Academic discussion for CS101 course", type: "Academic", icon: "computer", memberCount: 42 },
      { name: "Coding Club", description: "For coding enthusiasts", type: "Club", icon: "code", memberCount: 78 },
      { name: "Faculty Lounge", description: "Discussion space for faculty members", type: "Department", icon: "groups", memberCount: 24 },
      { name: "Hackathon 2023", description: "Hackathon event discussion", type: "Event", icon: "emoji_events", memberCount: 112 },
      { name: "Freshman Connect", description: "For first-year students", type: "Academic", icon: "school", memberCount: 156 }
    ];

    defaultGroups.forEach(group => this.createGroup(group));
    
    // Default feed items
    const defaultFeedItems: InsertFeedItem[] = [
      {
        title: "University Ranking",
        content: "University achieves top ranking in STEM research for the third consecutive year.",
        category: "Campus News",
        icon: "school",
        postedBy: "Admin",
        featured: false
      },
      {
        title: "Cultural Festival",
        content: "Annual Cultural Festival dates announced: March 15-18. Registration opens next week.",
        category: "Campus News",
        icon: "event",
        postedBy: "Events Committee",
        featured: false
      },
      {
        title: "Library Hours",
        content: "Library extends hours during finals week - now open 24/7 from Dec 10-22.",
        category: "Academic Updates",
        icon: "menu_book",
        postedBy: "Library",
        featured: false
      },
      {
        title: "Research Lab",
        content: "New research lab opening in the Science Building next month - student assistant positions available.",
        category: "Academic Updates",
        icon: "science",
        postedBy: "Science Department",
        featured: false
      },
      {
        title: "New Computer Science Lab Opens",
        content: "State-of-the-art facilities now available to all Computer Science and Engineering students. The lab features 50 workstations with the latest hardware and software.",
        category: "Featured Post",
        icon: "computer",
        postedBy: "Technology Department",
        featured: true
      }
    ];

    defaultFeedItems.forEach(item => this.createFeedItem(item));
    
    // Default events
    const now = new Date();
    const defaultEvents: InsertEvent[] = [
      {
        title: "Guest Lecture: AI in Healthcare",
        description: "Speaker: Dr. Emily Chen, Stanford Medical",
        date: new Date(now.getFullYear(), now.getMonth(), 8),
        startTime: "2:00 PM",
        endTime: "4:00 PM",
        location: "Auditorium Hall",
        type: "event",
        createdBy: 1
      },
      {
        title: "Midterm Exam: Data Structures",
        description: "CS201 - Comprehensive exam on Chapters 1-5",
        date: new Date(now.getFullYear(), now.getMonth(), 13),
        startTime: "10:00 AM",
        endTime: "12:00 PM",
        location: "Lab Building, Room 302",
        type: "exam",
        createdBy: 1
      },
      {
        title: "Hackathon: Sustainable Tech Solutions",
        description: "24-hour coding event with industry mentors",
        date: new Date(now.getFullYear(), now.getMonth(), 16),
        startTime: "6:00 PM",
        endTime: "",
        location: "Innovation Lab",
        type: "event",
        createdBy: 1
      },
      {
        title: "Final Exam: Programming Fundamentals",
        description: "Covers all course material",
        date: new Date(now.getFullYear(), now.getMonth(), 21),
        startTime: "9:00 AM",
        endTime: "11:00 AM",
        location: "Main Hall",
        type: "exam",
        createdBy: 1
      },
      {
        title: "Career Fair",
        description: "Meet recruiters from top tech companies",
        date: new Date(now.getFullYear(), now.getMonth(), 25),
        startTime: "10:00 AM",
        endTime: "4:00 PM",
        location: "Student Center",
        type: "event",
        createdBy: 1
      },
      {
        title: "Final Exam: Database Systems",
        description: "Comprehensive exam on SQL and database design",
        date: new Date(now.getFullYear(), now.getMonth(), 30),
        startTime: "1:00 PM",
        endTime: "3:00 PM",
        location: "Tech Building, Room 105",
        type: "exam",
        createdBy: 1
      }
    ];

    defaultEvents.forEach(event => this.createEvent(event));
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByCollegeId(collegeId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.collegeId === collegeId
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Announcement methods
  async getAnnouncements(): Promise<(Announcement & { userName: string; userRole: string })[]> {
    const announcementsList = Array.from(this.announcements.values());
    
    // Sort by created date descending (newest first)
    announcementsList.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateB - dateA;
    });
    
    return announcementsList.map(announcement => {
      const user = this.users.get(announcement.userId);
      return {
        ...announcement,
        userName: user ? user.name : "Unknown User",
        userRole: user ? user.role : "unknown"
      };
    });
  }

  async createAnnouncement(insertAnnouncement: InsertAnnouncement): Promise<Announcement> {
    const id = this.currentAnnouncementId++;
    const announcement: Announcement = {
      ...insertAnnouncement,
      id,
      createdAt: new Date()
    };
    this.announcements.set(id, announcement);
    return announcement;
  }

  // Group methods
  async getGroups(): Promise<Group[]> {
    return Array.from(this.groups.values());
  }

  async getGroup(id: number): Promise<Group | undefined> {
    return this.groups.get(id);
  }

  async createGroup(insertGroup: InsertGroup): Promise<Group> {
    const id = this.currentGroupId++;
    const group: Group = { ...insertGroup, id };
    this.groups.set(id, group);
    return group;
  }

  // Group message methods
  async getGroupMessages(groupId: number): Promise<(GroupMessage & { userName: string; userRole: string })[]> {
    const messages = Array.from(this.groupMessages.values())
      .filter(message => message.groupId === groupId)
      .sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateA - dateB; // Ascending order (oldest first)
      });

    return messages.map(message => {
      const user = this.users.get(message.userId);
      return {
        ...message,
        userName: user ? user.name : "Unknown User",
        userRole: user ? user.role : "unknown"
      };
    });
  }

  async createGroupMessage(insertMessage: InsertGroupMessage): Promise<GroupMessage> {
    const id = this.currentGroupMessageId++;
    const message: GroupMessage = {
      ...insertMessage,
      id,
      createdAt: new Date()
    };
    this.groupMessages.set(id, message);
    return message;
  }

  // Event methods
  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = this.currentEventId++;
    const event: Event = { ...insertEvent, id };
    this.events.set(id, event);
    return event;
  }

  // Feed methods
  async getFeedItems(): Promise<FeedItem[]> {
    return Array.from(this.feedItems.values()).sort((a, b) => {
      // Featured items first, then sort by posted date (newest first)
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      
      const dateA = new Date(a.postedAt).getTime();
      const dateB = new Date(b.postedAt).getTime();
      return dateB - dateA;
    });
  }

  async createFeedItem(insertFeedItem: InsertFeedItem): Promise<FeedItem> {
    const id = this.currentFeedItemId++;
    const feedItem: FeedItem = {
      ...insertFeedItem,
      id,
      postedAt: new Date()
    };
    this.feedItems.set(id, feedItem);
    return feedItem;
  }

  // User-Group methods
  async getUserGroups(userId: number): Promise<(UserGroup & { group: Group })[]> {
    const userGroupRelations = Array.from(this.userGroups.values())
      .filter(relation => relation.userId === userId);
    
    return userGroupRelations.map(relation => {
      const group = this.groups.get(relation.groupId);
      return {
        ...relation,
        group: group || { 
          id: -1, 
          name: "Unknown Group", 
          description: "", 
          type: "", 
          icon: "help", 
          memberCount: 0 
        }
      };
    });
  }

  async addUserToGroup(insertUserGroup: InsertUserGroup): Promise<UserGroup> {
    const id = this.currentUserGroupId++;
    const userGroup: UserGroup = { ...insertUserGroup, id };
    this.userGroups.set(id, userGroup);
    
    // Update member count for the group
    const group = this.groups.get(insertUserGroup.groupId);
    if (group) {
      group.memberCount = (group.memberCount || 0) + 1;
      this.groups.set(group.id, group);
    }
    
    return userGroup;
  }
}

// Database Storage implementation for production
export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByCollegeId(collegeId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.collegeId, collegeId));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        ...insertUser,
        department: insertUser.department || null,
        contact: insertUser.contact || null,
        office: insertUser.office || null
      })
      .returning();
    return user;
  }
  
  async getAnnouncements(): Promise<(Announcement & { userName: string; userRole: string })[]> {
    const result = await db.select({
      announcement: announcements,
      user: {
        name: users.name,
        role: users.role
      }
    })
    .from(announcements)
    .leftJoin(users, eq(announcements.userId, users.id))
    .orderBy(announcements.createdAt);
    
    return result.map(item => ({
      ...item.announcement,
      userName: item.user?.name || "Unknown User",
      userRole: item.user?.role || "unknown"
    }));
  }

  async createAnnouncement(insertAnnouncement: InsertAnnouncement): Promise<Announcement> {
    const [announcement] = await db
      .insert(announcements)
      .values({
        ...insertAnnouncement,
        department: insertAnnouncement.department || null,
      })
      .returning();
    return announcement;
  }
  
  async getGroups(): Promise<Group[]> {
    return await db.select().from(groups);
  }

  async getGroup(id: number): Promise<Group | undefined> {
    const [group] = await db.select().from(groups).where(eq(groups.id, id));
    return group || undefined;
  }

  async createGroup(insertGroup: InsertGroup): Promise<Group> {
    const [group] = await db
      .insert(groups)
      .values({
        ...insertGroup,
        memberCount: insertGroup.memberCount || 0,
      })
      .returning();
    return group;
  }
  
  async getGroupMessages(groupId: number): Promise<(GroupMessage & { userName: string; userRole: string })[]> {
    const result = await db.select({
      message: groupMessages,
      user: {
        name: users.name,
        role: users.role
      }
    })
    .from(groupMessages)
    .leftJoin(users, eq(groupMessages.userId, users.id))
    .where(eq(groupMessages.groupId, groupId))
    .orderBy(groupMessages.createdAt);
    
    return result.map(item => ({
      ...item.message,
      userName: item.user?.name || "Unknown User",
      userRole: item.user?.role || "unknown"
    }));
  }

  async createGroupMessage(insertMessage: InsertGroupMessage): Promise<GroupMessage> {
    const [message] = await db
      .insert(groupMessages)
      .values(insertMessage)
      .returning();
    return message;
  }
  
  async getEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const [event] = await db
      .insert(events)
      .values({
        ...insertEvent,
        startTime: insertEvent.startTime || null,
        endTime: insertEvent.endTime || null,
        location: insertEvent.location || null,
      })
      .returning();
    return event;
  }
  
  async getFeedItems(): Promise<FeedItem[]> {
    return await db.select()
      .from(feedItems)
      .orderBy(feedItems.postedAt);
  }

  async createFeedItem(insertFeedItem: InsertFeedItem): Promise<FeedItem> {
    const [feedItem] = await db
      .insert(feedItems)
      .values({
        ...insertFeedItem,
        title: insertFeedItem.title || null,
        featured: insertFeedItem.featured || false,
      })
      .returning();
    return feedItem;
  }
  
  async getUserGroups(userId: number): Promise<(UserGroup & { group: Group })[]> {
    const result = await db.select({
      userGroup: userGroups,
      group: groups
    })
    .from(userGroups)
    .leftJoin(groups, eq(userGroups.groupId, groups.id))
    .where(eq(userGroups.userId, userId));
    
    return result.filter(item => item.group !== null)
      .map(item => ({
        ...item.userGroup,
        group: item.group!
      }));
  }

  async addUserToGroup(insertUserGroup: InsertUserGroup): Promise<UserGroup> {
    const [userGroup] = await db
      .insert(userGroups)
      .values(insertUserGroup)
      .returning();
    
    // Update member count - this would ideally be a transaction
    const group = await this.getGroup(insertUserGroup.groupId);
    if (group) {
      await db.update(groups)
        .set({ memberCount: (group.memberCount || 0) + 1 })
        .where(eq(groups.id, group.id));
    }
    
    return userGroup;
  }
}

// Use database storage
export const storage = new DatabaseStorage();
