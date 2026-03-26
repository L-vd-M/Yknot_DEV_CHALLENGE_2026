// convex/crons.ts
// Schedules recurring background jobs using Convex's built-in cron system.
// - daily-journal-reminder: fires at 7 PM UTC every day.
// See Stack_Setup_Guide.md Section 7B for full implementation.

import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.daily(
  "daily-journal-reminder",
  { hourUTC: 19, minuteUTC: 0 },
  internal.notifications.sendDailyReminder
);

export default crons;
