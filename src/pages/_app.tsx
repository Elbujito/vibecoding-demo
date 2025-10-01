import "../styles/styles.css";
import type { AppProps } from "next/app";
import localFont from 'next/font/local';
import { useEffect } from "react";
import { initDatabase } from "../database/init";
import { SessionProvider } from "next-auth/react";
import { initializeApp, getApps } from "firebase/app";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

import "../config/i18n";

const myFont = localFont({
  src: "../../fonts/Mona-Sans.woff2",
  variable: "--font-mona-sans",
});

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

if (
  typeof window !== "undefined" &&
  firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "undefined" &&
  !getApps().length
) {
  initializeApp(firebaseConfig);
}

export default function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <SessionProvider session={session}>
      <main className={` ${myFont.variable} font-sans min-h-screen`}>
        <Component {...pageProps} />
        <Analytics />
        <SpeedInsights />
      </main>
    </SessionProvider>
  );
}