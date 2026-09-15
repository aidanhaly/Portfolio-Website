import type { Metadata } from "next";
import { JetBrains_Mono, VT323 } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import StatusBar from "@/components/StatusBar";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const vt323 = VT323({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Aidan Haly | Co-op Work Term Report",
  description:
    "CS student at the University of Guelph, AI specialization. Software Developer Co-op at AMD, building an internal AI assistant. Portfolio and co-op work term report.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[color:var(--color-bg)] text-[color:var(--color-text)]">
        <Sidebar />
        <main className="md:ml-56">
          <div className="mx-auto max-w-5xl pt-16 md:pt-8 pb-16 px-4 md:px-10">
            {children}
          </div>
        </main>
        <StatusBar />
      </body>
    </html>
  );
}
