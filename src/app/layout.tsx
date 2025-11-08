import "./globals.css";
import Navbar from "./components/Navbar";
import { ReactNode } from "react";

export const metadata = {
  title: "Shoaib AI Project",
  description: "Artificial Intelligence Website by Shoaib Hassan",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar har page ke upar dikhai dega */}
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
