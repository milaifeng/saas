import { QueryProvider } from "@/providers/queryProvider";
import { Toaster } from "@/components/ui";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { config } from "dotenv";
import { SheetProvider } from "@/providers/sheetProvider";
config({ path: ".env.local" });
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}
    >
      <html lang="en">
        <head>
          <title>saas</title>
          <meta
            name="viewport"
            content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=0,viewport-fit=cover"
          ></meta>
        </head>
        <body>
          <QueryProvider>
            <SheetProvider />
            <Toaster />
            {children}
          </QueryProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
