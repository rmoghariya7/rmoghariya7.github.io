"use client";

import { useEffect, useState } from "react";

const sections = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

/** Section links that highlight where the reader is. */
export default function SideNav() {
  const [current, setCurrent] = useState("about");

  useEffect(() => {
    function update() {
      const line = window.innerHeight * 0.35;
      let found = sections[0][0];
      for (const [id] of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) found = id;
      }
      const page = document.documentElement;
      if (window.scrollY + window.innerHeight >= page.scrollHeight - 4) found = "contact";
      setCurrent(found);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Sections">
      {sections.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
