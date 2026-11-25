import Link from "next/link";
import { ClockIcon, ViewfinderCircleIcon, MoonIcon } from "@heroicons/react/24/outline";
import TipCard from "@/components/TipCard";
import TipOfTheDay from "@/components/TipOfTheDay";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Study Smarter, Not Harder</h1>
        <p>
          The purpose of this website is to help students build effective study
          habits through short, practical tips.
        </p>
        <Link href="/tips" className="button">
          See All Tips
        </Link>
      </section>

      <TipOfTheDay />

      <h2>Quick Highlights</h2>
      <div className="grid">
        <TipCard icon={<ClockIcon />} title="Plan Your Time" description="Make a simple daily schedule and stick to it." />
        <TipCard icon={<ViewfinderCircleIcon />} title="Stay Focused" description="Study in short sessions with no distractions." />
        <TipCard icon={<MoonIcon />} title="Rest Well" description="Sleep and breaks help your brain remember more." />
      </div>
    </>
  );
}
