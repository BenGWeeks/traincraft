import "@fontsource-variable/inter";
import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {
  title:
    "TrainCraft — No tender required. A community-built rail app for Great Britain",
  description:
    "Help passengers, railway staff and developers build an independent, open-source app for journey planning, fares and tickets across Great Britain.",
  alternates: { canonical: "https://thetraincraft.com/" },
  icons: { icon: "/mark.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
