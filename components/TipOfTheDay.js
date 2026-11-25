"use client";

import { useState, useEffect } from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { tips } from "@/lib/tips";

// Picks one tip per calendar day (computed on the client after mount).
export default function TipOfTheDay() {
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const day = Math.floor(Date.now() / 86400000);
    setTip(tips[day % tips.length]);
  }, []);

  return (
    <section className="tip-of-day">
      <SparklesIcon className="tod-icon" aria-hidden="true" />
      <div>
        <h2>Tip of the Day</h2>
        {tip ? (
          <p><strong>{tip.title}:</strong> {tip.description}</p>
        ) : (
          <p>&nbsp;</p>
        )}
      </div>
    </section>
  );
}
