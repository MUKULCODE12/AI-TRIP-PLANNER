import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const CreateTripDetail = mutation({
  // 1. Define the 'uid' in the arguments so Convex allows the frontend to send it
  args: {
    tripId: v.string(),
    tripDetail: v.any(),
    uid: v.id("UserTable"), // Use v.id to ensure it's a valid Convex ID
  },
  handler: async (ctx, args) => {
    // 2. Insert the data including the user ID link
    const result = await ctx.db.insert('TripDetailTable', {
      tripId: args.tripId,
      tripDetail: args.tripDetail,
      uid: args.uid, // Saving the relationship
    });

    // 3. Optional: Return the ID of the new trip record
    return result;
  },
});