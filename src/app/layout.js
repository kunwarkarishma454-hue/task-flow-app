import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Task-Flow | Task Management App",

  description:
    "Organize your daily tasks, manage projects, and boost productivity with Task-Flow.",

  keywords: [
    "Task Manager",
    "Todo App",
    "Task-Flow",
    "Productivity",
    "Next.js",
  ],

  authors: [{ name: "Karishma" }],

  creator: "Karishma",

  publisher: "Task-Flow",

  applicationName: "Task-Flow",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/icon.webp",
    shortcut: "/icon.webp",
  },

  openGraph: {
    title: "Task-Flow",
    description:
      "Manage your daily tasks with a clean and modern interface.",

    url: "https://task-flow-app-six-ruddy.vercel.app",

    siteName: "Task-Flow",

    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Task-Flow - Task Management App",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Task-Flow",
    description: "Boost your productivity with Task-Flow.",
    images: ["/og-image.webp"],
  },

  category: "Productivity",

  metadataBase: new URL(
    "https://task-flow-app-six-ruddy.vercel.app"
  ),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}