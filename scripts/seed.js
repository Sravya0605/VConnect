// Database seeding script
import { db } from '../server/db.js';
import { users, announcements, groups, events, feedItems } from '../shared/schema.js';
import bcrypt from 'bcryptjs';

async function seed() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  console.log('Clearing existing data...');
  try {
    await db.delete(announcements);
    await db.delete(events);
    await db.delete(feedItems);
    await db.delete(groups);
    await db.delete(users);
    console.log('Existing data cleared.');
  } catch (error) {
    console.error('Error clearing data:', error);
  }

  // Create users
  console.log('Creating users...');
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const adminUser = await db.insert(users).values({
    collegeId: 'admin123',
    password: hashedPassword,
    name: 'Admin User',
    email: 'admin@vconnect.edu',
    role: 'Faculty',
    department: 'Administration',
    contact: '555-1000',
    office: 'Admin Building 100'
  }).returning();

  const facultyUser = await db.insert(users).values({
    collegeId: 'faculty456',
    password: hashedPassword,
    name: 'Professor Smith',
    email: 'smith@vconnect.edu',
    role: 'Faculty',
    department: 'Computer Science',
    contact: '555-2000',
    office: 'Tech Building 200'
  }).returning();

  const clubLeaderUser = await db.insert(users).values({
    collegeId: 'leader789',
    password: hashedPassword,
    name: 'Jane Leader',
    email: 'jane@vconnect.edu',
    role: 'Club Leader',
    department: 'Student Activities',
    contact: '555-3000'
  }).returning();

  const studentUser = await db.insert(users).values({
    collegeId: 'student101',
    password: hashedPassword,
    name: 'Bob Student',
    email: 'bob@vconnect.edu',
    role: 'Student',
    department: 'Computer Science',
    contact: '555-4000'
  }).returning();
  
  console.log('Users created.');

  // Create groups
  console.log('Creating groups...');
  const csGroup = await db.insert(groups).values({
    name: 'Computer Science Club',
    description: 'A group for CS enthusiasts',
    type: 'Club',
    icon: 'laptop'
  }).returning();

  const mathGroup = await db.insert(groups).values({
    name: 'Math Study Group',
    description: 'Weekly math problem solving',
    type: 'Academic',
    icon: 'calculator'
  }).returning();

  const eventGroup = await db.insert(groups).values({
    name: 'Campus Events',
    description: 'All campus events and activities',
    type: 'Event',
    icon: 'calendar'
  }).returning();
  
  console.log('Groups created.');

  // Create announcements
  console.log('Creating announcements...');
  await db.insert(announcements).values({
    userId: facultyUser[0].id,
    content: 'Welcome to the new semester! Office hours will be Monday & Wednesday 2-4 PM.',
    department: 'Computer Science',
    createdAt: new Date()
  });

  await db.insert(announcements).values({
    userId: clubLeaderUser[0].id,
    content: 'CS Club meeting this Friday at 6 PM in the Tech Building room 101.',
    department: 'Student Activities',
    createdAt: new Date()
  });
  
  console.log('Announcements created.');

  // Create events
  console.log('Creating events...');
  await db.insert(events).values({
    title: 'Midterm Exam',
    description: 'Computer Science midterm covering chapters 1-5',
    date: new Date(new Date().setDate(new Date().getDate() + 14)),
    startTime: '13:00',
    endTime: '15:00',
    location: 'Science Building Room 302',
    type: 'exam'
  });

  await db.insert(events).values({
    title: 'Spring Career Fair',
    description: 'Annual career fair with 50+ companies',
    date: new Date(new Date().setDate(new Date().getDate() + 30)),
    startTime: '10:00',
    endTime: '16:00',
    location: 'Student Center',
    type: 'event'
  });
  
  console.log('Events created.');

  // Create feed items
  console.log('Creating feed items...');
  await db.insert(feedItems).values({
    title: 'New Library Hours',
    content: 'The library will now be open until midnight on weekdays.',
    category: 'Announcement',
    icon: 'book',
    postedBy: 'Library Services',
    postedAt: new Date(),
    featured: true
  });

  await db.insert(feedItems).values({
    title: 'Campus Wi-Fi Upgrade',
    content: 'Campus Wi-Fi will be upgraded this weekend. Expect brief outages.',
    category: 'Notification',
    icon: 'wifi',
    postedBy: 'IT Department',
    postedAt: new Date(),
    featured: false
  });
  
  console.log('Feed items created.');

  console.log('✅ Seeding completed successfully!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Error seeding database:', error);
  process.exit(1);
});