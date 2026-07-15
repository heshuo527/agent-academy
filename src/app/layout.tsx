import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "Agent Academy · 拼装一个 AI Agent",
  description: "碎片化趣味学习 AI-Agent 高频面试题",
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  themeColor: "#0a0a14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        <div className="mx-auto min-h-screen max-w-md pb-24 sm:max-w-2xl md:max-w-4xl">
          {children}
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
