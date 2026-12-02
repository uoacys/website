import { cn } from "cn";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppQueryProvider } from "@/providers/app-query-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UOACYS",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(inter.className, "h-full antialiased")}>
      <body className="min-h-full flex flex-col">
        <AppQueryProvider>{children}</AppQueryProvider>
      </body>
    </html>
  );
}
