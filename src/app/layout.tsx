import { Analytics } from "@vercel/analytics/next"
import "./globals.css";
import type { ReactNode } from "react";
export const metadata = {
  title: "GymFlow | Gym management",
  description: "Manage your gym in one place",
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <Analytics />
      <body>
        <div id="gymflow-content">{children}</div>
      </body>
    </html>
  );
}
