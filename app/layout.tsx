import { ClerkProvider } from '@clerk/nextjs';
import { ConvexClientProvider } from "./ConvexClientProvider";
import { UserDetailProvider } from "./provider";
import Header from "./_components/Header"; // ✅ Import your Header
import "./globals.css";
import { Outfit } from "next/font/google"; // ✅ Add a clean font

const outfit = Outfit({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={outfit.className}> {/* ✅ Apply the font */}
          <ConvexClientProvider>
            <UserDetailProvider>
              <Header /> {/* ✅ Header stays consistent across all pages */}
              <main>{children}</main>
            </UserDetailProvider>
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}