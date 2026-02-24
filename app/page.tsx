import { Button } from "@/components/ui/button";
import Image from "next/image";
import Hero from "./_components/Hero";
import { Popularcitylist } from "./_components/Popluarcitylist";

export default function Home() {
  return (
      <div className="space-y-10 pb-20"> {/* Adds consistent vertical gap */}
        <Hero />
        
        <div className="mt-10">
          <Popularcitylist />
        </div>
        
        {/* You could add a 'Features' or 'How it works' section here later */}
      </div>
  );
}