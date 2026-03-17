import { Space_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Palash Sadhwani | Software Developer",
  description:
    "3D AI-lab portfolio of Palash Sadhwani — Software Developer | AI & Systems Enthusiast.",
  openGraph: {
    title: "Palash Sadhwani | Software Developer",
    description:
      "A 3D AI-lab portfolio — systems, real-time apps, and AI-driven work in a cinematic scroll journey.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${splineMono.variable} antialiased bg-black text-white selection:bg-cyan-300/20 selection:text-cyan-100`}
      >
        {children}
      </body>
    </html>
  );
}
