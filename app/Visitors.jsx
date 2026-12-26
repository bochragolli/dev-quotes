// Registers the visit and displays the total in the footer.
"use client";

import { Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Visitors() {
  const [total, setTotal] = useState("…");
  const started = useRef(false);

  useEffect(() => {
    // Strict Mode replays effects in development. Only register once.
    if (started.current) return;
    started.current = true;
    fetch("/api/visitors", { method: "POST" })
      .then((response) => response.json())
      .then((data) => setTotal(data.total.toLocaleString("en-US")))
      .catch(() => setTotal("Unavailable"));
  }, []);

  return (
    <span className="flex items-center gap-2">
      <Users size={18} aria-hidden /> Visitors <strong>{total}</strong>
    </span>
  );
}
