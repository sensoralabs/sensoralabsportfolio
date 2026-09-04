import { Analytics } from "@vercel/analytics/react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { MotionLab } from "./components/MotionLab";
import { AIAgentShowcase } from "./components/AIAgentShowcase";
import { Apps } from "./components/Apps";
import { Clients } from "./components/Clients";
import { WorkingOn } from "./components/WorkingOn";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <Nav />
      <main>
        <Hero />
        <Work />
        <MotionLab />
        <AIAgentShowcase />
        <Apps />
        <Clients />
        <WorkingOn />
      </main>
      <Contact />
      <Analytics />
    </div>
  );
}
