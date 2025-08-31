import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Instructor from '../components/Instructor';
import Modules from '../components/Modules';
import Pricing from '../components/Pricing';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen transition-colors duration-300">
      <Navigation />
      <Hero />
      <Instructor />
      <Modules />
      <Pricing />
      <About />
      <Contact />
      <Footer />
      
      {/* JSON-LD for Course Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "name": "Master Markets Trading Education Program",
            "description": "Comprehensive trading education covering technical analysis, chart patterns, F&O strategies, and Elliott Wave theory",
            "provider": {
              "@type": "Organization",
              "name": "Master Markets",
              "url": "https://www.master-markets.in"
            },
            "offers": {
              "@type": "Offer",
              "price": "5999",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            },
            "courseMode": ["Online", "Blended"],
            "locationCreated": {
              "@type": "Place",
              "name": "Rohtak, Haryana"
            },
            "inLanguage": "en-IN",
            "teaches": [
              "Technical Analysis",
              "Chart Patterns",
              "F&O Strategies", 
              "Elliott Wave Theory",
              "Risk Management",
              "Trading Psychology"
            ]
          })
        }}
      />
      
      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Do I need prior trading knowledge?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No! Our modules are designed for beginners and build progressively to advanced levels."
                }
              },
              {
                "@type": "Question", 
                "name": "What's the time commitment?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Each module can be completed at your own pace, typically 2-4 weeks per module."
                }
              },
              {
                "@type": "Question",
                "name": "Is there ongoing support?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, you get complete access to materials and ongoing support from our team."
                }
              }
            ]
          })
        }}
      />
    </main>
  );
} 