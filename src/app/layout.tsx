import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
export const metadata: Metadata = { title: "OpsFlow — Operations Workflow Platform", description: "Automate operations with workflows, task management, team coordination, and smart automations." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en"><body className="antialiased"><Sidebar /><main className="md:ml-64 min-h-screen pb-20 md:pb-0">{children}</main></body></html>);
}
