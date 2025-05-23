import express, { type Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { 
  insertUserSchema, 
  insertAnnouncementSchema, 
  insertGroupSchema,
  insertGroupMessageSchema, 
  UserRole,
  users
} from "@shared/schema";
import session from "express-session";
import memoryStore from "memorystore";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";

const MemoryStore = memoryStore(session);

// Middleware to check if user is authenticated
const isAuthenticated = (req: Request, res: Response, next: Function) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
};

// Middleware to check if user has required role
const hasRole = (roles: string[]) => {
  return (req: Request, res: Response, next: Function) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    
    const user = req.user as any;
    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: "Forbidden: insufficient permissions" });
    }
    
    next();
  };
};

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // Configure session
  app.use(
    session({
      cookie: { maxAge: 86400000 }, // 24 hours
      store: new MemoryStore({
        checkPeriod: 86400000, // prune expired entries every 24h
      }),
      resave: false,
      saveUninitialized: false,
      secret: process.env.SESSION_SECRET || "vconnect-dev-secret",
    })
  );

  // Initialize passport
  app.use(passport.initialize());
  app.use(passport.session());

  // Configure passport local strategy
  passport.use(
    new LocalStrategy(
      { usernameField: "collegeId" },
      async (collegeId, password, done) => {
        try {
          const user = await storage.getUserByCollegeId(collegeId);
          
          if (!user) {
            return done(null, false, { message: "Invalid college ID or password" });
          }
          
          // In a real app, password should be hashed
          if (user.password !== password) {
            return done(null, false, { message: "Invalid college ID or password" });
          }
          
          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  // Authentication routes
  app.post("/api/auth/login", passport.authenticate("local"), (req, res) => {
    res.json(req.user);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout(() => {
      res.status(200).json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/user", (req, res) => {
    if (req.isAuthenticated()) {
      res.json(req.user);
    } else {
      res.status(401).json({ message: "Not authenticated" });
    }
  });

  // User registration
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByCollegeId(userData.collegeId);
      
      if (existingUser) {
        return res.status(400).json({ message: "College ID already in use" });
      }
      
      // In a real app, password would be hashed here
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid user data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Server error" });
      }
    }
  });

  // Announcements routes
  app.get("/api/announcements", async (req, res) => {
    try {
      const announcements = await storage.getAnnouncements();
      res.json(announcements);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post(
    "/api/announcements", 
    isAuthenticated, 
    hasRole([UserRole.FACULTY, UserRole.CLUB_LEADER]), 
    async (req, res) => {
      try {
        const user = req.user as any;
        const announcementData = insertAnnouncementSchema.parse(req.body);
        const announcement = await storage.createAnnouncement(announcementData);
        
        // Also create a feed item for this announcement
        await storage.createFeedItem({
          title: `New Announcement from ${user.role}`,
          content: announcementData.content,
          category: "Announcement",
          icon: "megaphone",
          postedBy: user.name,
          featured: true
        });
        
        res.status(201).json(announcement);
      } catch (error) {
        if (error instanceof z.ZodError) {
          res.status(400).json({ message: "Invalid announcement data", errors: error.errors });
        } else {
          console.error("Error creating announcement:", error);
          res.status(500).json({ message: "Server error" });
        }
      }
    }
  );

  // Groups routes
  app.get("/api/groups", isAuthenticated, async (req, res) => {
    try {
      const groups = await storage.getGroups();
      res.json(groups);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/groups/:id", isAuthenticated, async (req, res) => {
    try {
      const groupId = parseInt(req.params.id);
      const group = await storage.getGroup(groupId);
      
      if (!group) {
        return res.status(404).json({ message: "Group not found" });
      }
      
      res.json(group);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });
  
  app.post(
    "/api/groups",
    isAuthenticated,
    hasRole([UserRole.FACULTY, UserRole.CLUB_LEADER]),
    async (req, res) => {
      try {
        const user = req.user as any;
        const groupData = insertGroupSchema.parse(req.body);
        const group = await storage.createGroup(groupData);
        
        // Also create a feed item for this group creation
        await storage.createFeedItem({
          title: `New Group Created: ${groupData.name}`,
          content: groupData.description,
          category: "Group",
          icon: groupData.icon || "users-round",
          postedBy: user.name,
          featured: false
        });
        
        res.status(201).json(group);
      } catch (error) {
        console.error("Error creating group:", error);
        if (error instanceof z.ZodError) {
          res.status(400).json({ message: "Invalid group data", errors: error.errors });
        } else {
          res.status(500).json({ message: "Server error" });
        }
      }
    }
  );

  // Group messages routes
  app.get("/api/groups/:id/messages", isAuthenticated, async (req, res) => {
    try {
      const groupId = parseInt(req.params.id);
      const group = await storage.getGroup(groupId);
      
      if (!group) {
        return res.status(404).json({ message: "Group not found" });
      }
      
      const messages = await storage.getGroupMessages(groupId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/groups/:id/messages", isAuthenticated, async (req, res) => {
    try {
      const groupId = parseInt(req.params.id);
      const group = await storage.getGroup(groupId);
      
      if (!group) {
        return res.status(404).json({ message: "Group not found" });
      }
      
      const user = req.user as any;
      const messageData = insertGroupMessageSchema.parse({
        ...req.body,
        groupId,
        userId: user.id
      });
      
      const message = await storage.createGroupMessage(messageData);
      res.status(201).json(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid message data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Server error" });
      }
    }
  });

  // Events routes
  app.get("/api/events", isAuthenticated, async (req, res) => {
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // Feed routes
  app.get("/api/feed", isAuthenticated, async (req, res) => {
    try {
      const feedItems = await storage.getFeedItems();
      res.json(feedItems);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // User groups routes
  app.get("/api/users/me/groups", isAuthenticated, async (req, res) => {
    try {
      const user = req.user as any;
      const userGroups = await storage.getUserGroups(user.id);
      res.json(userGroups);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  return httpServer;
}
