"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-stone-900 text-white text-center py-2.5 px-4 text-sm tracking-wide">
      <p className="font-light">
        <span className="inline-block animate-pulse mr-1">🌍</span>{" "}
        Worldwide Shipping &nbsp;|&nbsp; Free Shipping Over{" "}
        <span className="font-semibold">$149</span> &nbsp;|&nbsp; Selected
        countries apply
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
        aria-label="Close announcement"
      >
        <X size={16} />
      </button>
    </div>
  );
}
