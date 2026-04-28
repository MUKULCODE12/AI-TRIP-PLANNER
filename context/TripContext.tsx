"use client";

import { createContext, useContext, useState } from "react";

type TripPlan = {
  origin?: string;
  destination?: string;
  duration?: string;
  budget?: string;
  groupSize?: string;
  group_size?: string;
  itinerary?: Array<{
    day: number;
    title: string;
    activities: Array<{
      time: string;
      activity: string;
      description: string;
      estimatedCost: string;
    }>;
  }>;
  hotels?: Array<{
    name: string;
    pricePerNight: string;
    rating: string;
    description: string;
  }>;
  estimatedTotalCost?: string;
  [key: string]: any;
};

type TripContextType = {
  tripData: { trip_plan: TripPlan } | null;
  setTripData: React.Dispatch<React.SetStateAction<{ trip_plan: TripPlan } | null>>;
};

const TripContext = createContext<TripContextType | null>(null);

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [tripData, setTripData] = useState<{ trip_plan: TripPlan } | null>(null);

  return (
    <TripContext.Provider value={{ tripData, setTripData }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTripContext() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error("useTripContext must be used inside TripProvider");
  }
  return context;
}
