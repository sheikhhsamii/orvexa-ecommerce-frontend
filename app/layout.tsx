import { fontVariables } from "@/src/config/font";
import { defaultMetadata } from "@/src/config/metadeta";
import { AppProvider } from "@/src/providers/AppProvider";
import "@/src/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
