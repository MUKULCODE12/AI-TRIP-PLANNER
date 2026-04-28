import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateTripDetail = mutation({
  args: {
    tripId: v.string(),
    tripDetail: v.any(),
    uid: v.id("UserTable"),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.insert("TripDetailTable", {
      tripId: args.tripId,
      tripDetail: args.tripDetail,
      uid: args.uid,
    });
    return result;
  },
});

// Get all trips for a specific user
export const GetUserTrips = query({
  args: {
    uid: v.id("UserTable"),
  },
  handler: async (ctx, args) => {
    const trips = await ctx.db
      .query("TripDetailTable")
      .withIndex("by_uid", (q) => q.eq("uid", args.uid))
      .order("desc")
      .collect();
    return trips;
  },
});

// Get a single trip by its tripId string
export const GetTripByTripId = query({
  args: {
    tripId: v.string(),
  },
  handler: async (ctx, args) => {
    const trip = await ctx.db
      .query("TripDetailTable")
      .filter((q) => q.eq(q.field("tripId"), args.tripId))
      .unique();
    return trip;
  },
});

// Delete a trip by its Convex document _id
export const DeleteTrip = mutation({
  args: {
    id: v.id("TripDetailTable"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return { success: true };
  },
});