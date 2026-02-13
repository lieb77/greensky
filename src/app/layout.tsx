import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

import Profile from "~/components/Profile";
import Sidebar from "~/components/Sidebar";
import { getSession } from "~/lib/session";

export const dynamic = "force-dynamic";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Greensky",
  description: "Like Blyesky, only Green",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();
  const did = session?.did ?? null;

  return (
    <html lang="en">
      <body className={`${inter.className} flex bg-gray-800 text-gray-100 min-h-screen`}>
        <Sidebar />
        <div className="flex-grow bg-gray-800">
          <Profile did={did} />
          {children}
        </div>
      </body>
    </html>
  );
}
