import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import QuickCallButton from '@/components/QuickCallButton'

export const metadata: Metadata = {
  title: 'Autoservice Militari - Service Auto Premium București Sector 6',
  description: 'Autoservice Militari - Service auto profesional în București Sector 6. Diagnostic, reparații, întreținere auto. Experiență de peste 20 de ani. Contact: 0724191168',
  keywords: 'service auto bucuresti, service auto sector 6, autoservice militari, reparatii auto, diagnostic auto, intretinere auto bucuresti',
  authors: [{ name: 'Autoservice Militari' }],
  openGraph: {
    title: 'Autoservice Militari - Service Auto Premium București',
    description: 'Service auto profesional în București Sector 6. Diagnostic, reparații, întreținere auto.',
    url: 'https://autoservicemilitari.ro',
    siteName: 'Autoservice Militari',
    locale: 'ro_RO',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutomotiveRepair",
              "name": "Autoservice Militari",
              "image": "https://autoservicemilitari.ro/logo.png",
              "description": "Service auto profesional în București Sector 6",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Strada Ion Manolescu 3",
                "addressLocality": "București",
                "postalCode": "077042",
                "addressCountry": "RO"
              },
              "telephone": "0724191168",
              "url": "https://autoservicemilitari.ro",
              "priceRange": "$$",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday"
                ],
                "opens": "08:00",
                "closes": "18:00"
              }
            })
          }}
        />
      </head>
      <body>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <QuickCallButton />
      </body>
    </html>
  )
}

