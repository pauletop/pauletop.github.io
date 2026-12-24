import {
  Cormorant_Garamond,
  Be_Vietnam_Pro,
  Shippori_Mincho,
  Water_Brush,
} from "next/font/google";
import "./globals.css";
import { VT323 } from "./fonts";
import Main from "@/components/Main";
import { ThemeProvider } from "@/components/ThemeProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  weight: ["500", "700", "800"],
  variable: "--font-mincho",
  preload: false,
  display: "swap",
});

const waterBrush = Water_Brush({
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  variable: "--font-calligraphy",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata = {
  title: "Phú Nguyễn (Paul) — Freelance Developer & Remote Builder",
  description:
    "Ho Chi Minh City–based CS graduate offering freelance web development, Python automation, backend APIs, Gemini/AI integration, and technical code review for remote teams.",
  keywords: [
    "Nguyen Minh Phu",
    "Paul Nguyen",
    "Freelance Developer",
    "Remote Software Engineer",
    "Python Automation",
    "Full-Stack Web Developer",
    "Spring Boot",
    "Next.js",
    "AI Integration",
    "Code Evaluator",
  ],
  icons: {
    icon: "/favicon.ico",
    android: "/android-chrome-192x192.png",
    apple: "/apple-touch-icon.png",
    androidManifest: "/site.webmanifest",
  },
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('phu-portfolio-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${shipporiMincho.variable} ${waterBrush.variable} ${beVietnamPro.variable} ${VT323.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Main>{children}</Main>
        </ThemeProvider>
      </body>
    </html>
  );
}
