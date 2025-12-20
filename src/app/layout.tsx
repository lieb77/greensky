import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Profile from '~/components/Profile';
import Sidebar from '~/components/Sidebar';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Greensky",
  description: "Like Blyesky, only Green",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex`}>
        <Sidebar />
        <div className="flex-grow bg-gray-100">
					<Profile />
					{children}
        </div>
      </body>
    </html>
  );
}
