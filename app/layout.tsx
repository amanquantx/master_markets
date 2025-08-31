import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '../components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Master Markets | Professional Trading Education & Technical Analysis Courses',
  description: 'Transform your trading with structured education in Rohtak and online. Master technical analysis, chart patterns, F&O strategies, and Elliott Wave theory. Live classes in Rohtak, Haryana + online modules for sustainable financial success.',
  keywords: [
    'trading education',
    'technical analysis courses',
    'stock market training India',
    'live trading classes Rohtak',
    'trading courses Haryana',
    'chart patterns',
    'Elliott Wave theory',
    'F&O strategies',
    'futures and options trading',
    'passive income trading',
    'stock market education Rohtak',
    'trading strategies',
    'financial markets training',
    'technical analysis India',
    'professional trading courses',
    'market mastery',
    'trading skills development',
    'offline trading classes',
    'Rohtak trading institute'
  ],
  authors: [{ name: 'Master Markets' }],
  creator: 'Master Markets',
  publisher: 'Master Markets',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.master-markets.in'),
  alternates: {
    canonical: 'https://www.master-markets.in',
  },
  openGraph: {
    title: 'Master Markets | Professional Trading Education & Technical Analysis',
    description: 'Transform your trading with live classes in Rohtak & online education. Master technical analysis, chart patterns, F&O strategies, and Elliott Wave theory for sustainable financial success.',
    url: 'https://www.master-markets.in',
    siteName: 'Master Markets',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Master Markets - Professional Trading Education',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Master Markets | Professional Trading Education',
    description: 'Master technical analysis, chart patterns, F&O strategies, and Elliott Wave theory with our structured trading education program.',
    images: ['/twitter-image.jpg'],
    creator: '@mastermarkets',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification',
    other: {
      'msvalidate.01': 'your-bing-verification',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://www.master-markets.in" />
        <meta name="theme-color" content="#FF6B35" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#D4AF37" media="(prefers-color-scheme: dark)" />
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Structured Data for Trading Education */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Master Markets",
              "description": "Professional trading education with live classes in Rohtak and online modules for technical analysis and sustainable financial success",
              "url": "https://www.master-markets.in",
              "logo": "https://www.master-markets.in/logo.png",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Rohtak",
                "addressRegion": "Haryana",
                "addressCountry": "India"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-98969-99778",
                "contactType": "customer service",
                "email": "hello@master-markets.in"
              },
              "offers": {
                "@type": "Offer",
                "name": "Trading Education Modules",
                "description": "Live classes in Rohtak + online comprehensive trading education program",
                "price": "5999",
                "priceCurrency": "INR"
              },
              "areaServed": ["India", "Haryana", "Rohtak"],
              "hasOfferCatalog": {
                "@type": "OfferCatalog", 
                "name": "Trading Courses",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Course",
                      "name": "Live Trading Classes - Rohtak"
                    }
                  },
                  {
                    "@type": "Offer", 
                    "itemOffered": {
                      "@type": "Course",
                      "name": "Online Trading Modules"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className={`${inter.className} transition-colors duration-300`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
} 