import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";
import GlobalEffectsProvider from "./GlobalEffectsProvider";
import { Providers } from "./providers";

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata = {
  title: "VoteFlow - Modern Polling Platform",
  description:
    "Create, manage, and share interactive polls with real-time results",
  generator: "MohammedTriou&AhmedAymenHarty",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/apple-icon.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>
          <Providers>
            <GlobalEffectsProvider>{children}</GlobalEffectsProvider>
          </Providers>
        </AuthProvider>
      </body>
    </html>
  );
}
