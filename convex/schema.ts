import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  UserTable: defineTable({
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
    subscription: v.optional(v.string()),
  }),

  TripDetailTable: defineTable({
    tripId: v.string(),     // The UUID generated in the frontend
    tripDetail: v.any(),    // The AI generated JSON
    uid: v.id("UserTable"), // <--- ADD THIS: Links the trip to the user's ID
  }).index("by_uid", ["uid"]), // Optional: Makes it faster to find trips for a specific user
});