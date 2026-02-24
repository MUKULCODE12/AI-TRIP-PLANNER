"use client";

import React from "react";
import ChatBox from "./_components/ChatBox";

/**
 * CreateTripPage Component
 * * This page implements a split-screen layout:
 * - Left Pane: The interactive AI Chat interface for collecting trip details.
 * - Right Pane: A placeholder for the map and generated itinerary.
 */
function CreateTripPage() {
  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] overflow-hidden">
      
      {/* LEFT PANE: Chat Interface
          Occupies 1/3 of the width on desktop.
          Contains the AI logic and UI selection components.
      */}
      <div className="w-full md:w-1/3 border-r bg-white overflow-y-auto">
        <ChatBox />
      </div>

      {/* RIGHT PANE: Map and Trip Plan Display
          Occupies the remaining 2/3 of the width.
          Visible only on medium screens and above.
      */}
      <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50 p-10">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
             {/* Simple visual placeholder for the map/plan area */}
             <div className="w-16 h-1 border-b-2 border-primary/20 mb-4"></div>
          </div>
          
          <h2 className="text-2xl font-semibold text-gray-800">
            Map and trip Plan to Display
          </h2>
          
          <p className="text-gray-400 max-w-sm mx-auto">
            Once you provide your trip details, your personalized itinerary 
            and destination map will be rendered here.
          </p>

          {/* Decorative element to match the 'premium' feel */}
          <div className="pt-8 opacity-20">
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-primary">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default CreateTripPage;