import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rahul Moghariya - Full-Stack Developer | AI Engineer",
  description:
    "Portfolio of Rahul Moghariya, a Full-Stack Developer and AI Engineer building SaaS products and enterprise web applications with React.js, TypeScript and Node.js.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Keeps the prompt box above the on-screen keyboard where the browser supports it.
  interactiveWidget: "resizes-content",
};

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `
try { var t = localStorage.getItem("theme"); } catch (e) {}
document.documentElement.dataset.theme =
  t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
