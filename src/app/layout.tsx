import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { cookies, headers } from "next/headers";
import { Navbar } from "@/components/layout/Navbar";
import { ConsoleEasterEgg } from "@/components/ui/ConsoleEasterEgg";
import { I18nProvider } from "@/context/I18nContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { dictionaries, languageCookie, resolveLanguage } from "@/lib/i18n";
import { resolveTheme, themeColors, themeCookie } from "@/lib/theme";
import { portfolioData } from "@/constants/portfolioData";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

async function getRequestLanguage() {
  const headerStore = await headers();
  const explicit = headerStore.get("x-portfolio-lang");
  if (explicit === "en" || explicit === "es") return explicit;
  const cookieStore = await cookies();
  return resolveLanguage(cookieStore.get(languageCookie)?.value);
}

async function getRequestTheme() {
  const cookieStore = await cookies();
  return resolveTheme(cookieStore.get(themeCookie)?.value);
}

export async function generateMetadata(): Promise<Metadata> {
  const language = await getRequestLanguage();
  const { title, description } = dictionaries[language].metadata;

  return {
    metadataBase: new URL(portfolioData.profile.url),
    title,
    description,
    alternates: {
      canonical: "/",
      languages: {
        "es-AR": "/",
        en: "/?lang=en",
      },
    },
    openGraph: {
      title,
      description,
      url: "/",
      type: "website",
      locale: language === "es" ? "es_AR" : "en_US",
      alternateLocale: language === "es" ? "en_US" : "es_AR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const theme = await getRequestTheme();
  return {
    themeColor: themeColors[theme],
    colorScheme: theme,
    viewportFit: "cover",
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const headerStore = await headers();
  const nonce = headerStore.get("x-nonce") ?? undefined;
  const language = await getRequestLanguage();
  const theme = await getRequestTheme();

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.profile.name,
    alternateName: portfolioData.profile.handle,
    url: portfolioData.profile.url,
    email: `mailto:${portfolioData.profile.email}`,
    jobTitle: language === "es" ? "Desarrollador web" : "Web developer",
    homeLocation: {
      "@type": "Place",
      name: "Merlo, Buenos Aires, Argentina",
    },
    sameAs: [portfolioData.profile.githubUrl, portfolioData.profile.linkedinUrl],
  });

  return (
    <html
      lang={language}
      data-theme={theme}
      suppressHydrationWarning
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <ThemeProvider initialTheme={theme}>
          <I18nProvider initialLanguage={language}>
            <ConsoleEasterEgg />
            <Navbar />
            {children}
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
