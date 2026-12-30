import "@fontsource-variable/inter";
import type { Metadata } from "next";
import "./style.css";

const demo = process.env.TRAINCRAFT_DEMO === "1";
const site = demo
  ? "https://demo.thetraincraft.com/"
  : "https://thetraincraft.com/";
const title = demo
  ? "TrainCraft — Journey demo"
  : "TrainCraft — No tender required.";
const description = demo
  ? "Explore fictional journeys, fares and a simulated Lightning payment. No tickets or real payments."
  : "Join passengers, railway staff and developers building an independent, open-source rail app for Great Britain.";
const image = {
  url: new URL("/social-preview.png", site).href,
  width: 1200,
  height: 630,
  alt: "TrainCraft — No tender required. A Cambridge to London sample ticket and a train crossing a viaduct.",
};

export const metadata: Metadata = {
  title,
  description,
  robots: demo ? { index: false, follow: false } : undefined,
  alternates: { canonical: site },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/mark.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    url: site,
    siteName: "TrainCraft",
    locale: "en_GB",
    title,
    description,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

// Apply the saved preference before the static page paints.
const initialTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem("traincraft-theme"); } catch {}
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
})();`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
