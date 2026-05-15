import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mahmoud Elshater — AI Engineer",
  description:
    "I build AI agents and automation systems that transform business workflows into scalable infrastructure. Specializing in LangGraph, RAG, n8n, and custom AI solutions.",
  keywords: [
    "AI Engineer",
    "Automation Specialist",
    "AI Agents",
    "LangGraph",
    "RAG",
    "n8n",
    "WhatsApp Bots",
    "Self-hosted AI",
  ],
  openGraph: {
    title: "Mahmoud Elshater — AI Engineer",
    description:
      "I build AI agents and automation systems that transform business workflows into scalable infrastructure.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
