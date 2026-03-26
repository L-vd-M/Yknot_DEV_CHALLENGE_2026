// convex/schema.ts
// Defines the database tables and field validators.
// See Stack_Setup_Guide.md Section 7A for the full journalEntries schema.

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  journalEntries: defineTable({
    userId: v.string(),
    content: v.string(),
    createdAt: v.number(),
    // AI fields — populated after analysis action runs
    mood: v.optional(v.string()),           // e.g. "reflective", "anxious", "grateful"
    moodScore: v.optional(v.number()),      // -1.0 (very negative) → 1.0 (very positive)
    summary: v.optional(v.string()),        // 1–2 sentence AI summary
    tags: v.optional(v.array(v.string())), // e.g. ["work", "stress", "family"]
    analysed: v.boolean(),
  }).index("by_user", ["userId"]),
});
