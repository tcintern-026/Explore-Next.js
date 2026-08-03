import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Next.js Exploration | Umar",
  description: "A small Next.js practice project with Home and About pages.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-neutral-50 text-neutral-900">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
