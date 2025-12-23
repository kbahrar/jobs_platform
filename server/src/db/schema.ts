import { pgTable, text, timestamp, integer, varchar } from 'drizzle-orm/pg-core';

export const departments = pgTable('departments', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name', { length: 100 }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const positions = pgTable('positions', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  title: varchar('title', { length: 200 }).notNull(),
  departmentId: integer('department_id').references(() => departments.id).notNull(),
  workType: varchar('work_type', { length: 50 }).notNull(), // e.g., "Hybrid", "Remote", "On-site"
  location: varchar('location', { length: 200 }).notNull(),
  description: text('description').notNull(),
  whatWeDo: text('what_we_do'),
  yourMission: text('your_mission'),
  yourProfile: text('your_profile'),
  techStack: text('tech_stack'),
  whatWeOffer: text('what_we_offer'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const applications = pgTable('applications', {
  id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
  fullName: varchar('full_name', { length: 200 }).notNull(),
  email: varchar('email', { length: 200 }).notNull(),
  positionId: integer('position_id').references(() => positions.id),
  resumePath: varchar('resume_path', { length: 500 }).notNull(),
  isSpontaneous: integer('is_spontaneous').default(0).notNull(), // 0 = false, 1 = true
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

