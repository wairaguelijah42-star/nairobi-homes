import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import "./globals.css";
import { AIChatWidget } from "@/components/ai-chat-widget";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link rel="manifest" href="/manifest.json" />
          <meta name="theme-color" content="#0f172a" />
        </head>
        <body className={`${inter.className} antialiased`}>
          {children}
          <AIChatWidget />
        </body>
      </html>
    </ClerkProvider>
  );
}
