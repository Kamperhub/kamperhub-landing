import type { Metadata } from 'next';
import Image from 'next/image';
import ArticleLinks from '@/components/ArticleLinks';
import Link from 'next/link';
import { explorerPriceLabel } from '@/lib/explorerPrice';

export const revalidate = 3600;

const APP_URL = 'https://app.kamperhub.com';

export const metadata: Metadata = {
  title: 'Tow Simulator: Check If Your Truck Can Tow Your Trailer Safely | Weight Distribution & Compliance — KamperHub',
  description: 'Not a game — a towing compliance simulator. Check tongue weight, sway risk, cargo zones and GCWR compliance for your truck and trailer.',
  keywords: 'tow capacity calculator, can my truck tow my trailer, towing compliance check, trailer weight distribution simulator, towing setup check, tongue weight calculator, trailer sway risk checker',
  openGraph: {
    title: 'Tow Simulator: Check If Your Truck Can Tow Your Trailer Safely — KamperHub',
    description: 'Towing compliance simulator — not a game. Check weight distribution, sway risk, tongue weight and GCWR compliance for your truck and trailer combination.',
    url: 'https://kamperhub.com/us/tow-simulator',
    siteName: 'KamperHub',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://kamperhub.com/logo-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'KamperHub Tow Simulator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tow Simulator: Can Your Truck Tow Your Trailer Safely? — KamperHub',
    description: 'Towing compliance simulator. Check weight distribution, sway risk, tongue weight and GCWR compliance — all in one view.',
    images: ['https://kamperhub.com/logo-banner.jpg'],
  },
  alternates: {
    canonical: 'https://kamperhub.com/us/tow-simulator',
  },
};

const colors = {
  primary: '#6b8e6b',
  primaryDark: '#5a7a5a',
  accent: '#c97b5d',
  cream: '#fdfbf7',
  darkEarth: '#3d3229',
  slate: '#5a6672',
  white: '#FFFFFF',
};

// Explorer's price switches $10/yr -> $19/yr at midnight AEST 1 Oct 2026 (src/lib/explorerPrice.ts).
// Built as a function, not a module-level const, so it recomputes on every render/revalidation.
function buildFaqs() {
  return [
  {
    question: 'What is a tow simulator and why do I need one?',
    answer: 'A tow simulator is a digital tool that models your complete tow setup — truck, trailer, cargo, passengers, and accessories — and shows you how weight is distributed across the combination. Unlike a basic weight calculator that only checks totals, a simulator shows you WHERE weight is sitting and how it affects stability, tongue weight, and axle weights. It lets you experiment with loading changes before you physically move anything.',
  },
  {
    question: 'How is the tow simulator different from a weight calculator?',
    answer: `A weight calculator checks whether your totals (GVWR, trailer GVWR, GCWR) are within limits — it gives you a pass or fail. The tow simulator goes deeper: it models weight distribution across cargo zones (front, middle, rear of the trailer), shows how your loading affects tongue weight percentage, displays sway risk indicators, and lets you move items between zones to see the impact in real time. Think of the calculator as a scale check, and the simulator as a full loading analysis. Free users see a read-only sample rig; Explorer (${explorerPriceLabel('year')}) unlocks the simulator on your own rig with the axle position slider; Pro ($49/year) adds interactive cargo zone editing, scenarios and the weight distribution hitch toggle.`,
  },
  {
    question: 'When should I use the tow simulator?',
    answer: 'The most valuable times to use the simulator are: before buying a trailer (will your truck handle it?), before a long trip (is your load distribution safe?), after adding new accessories like toolboxes or roof racks (how does the extra weight affect your setup?), and whenever you\'re carrying significantly more water, fuel, or gear than usual.',
  },
  {
    question: 'What does the tow simulator check?',
    answer: 'The simulator checks and visualizes: total truck and trailer weights against manufacturer limits (GVWR, GCWR), tongue weight as a percentage of trailer loaded weight (10-15% safe range in the US), weight distribution across trailer loading zones, sway risk based on your tongue weight percentage and rear overhang loading, and a GCWR donut chart showing how close you are to your combined weight limit.',
  },
  {
    question: 'Can I load my actual truck and trailer specs into the simulator?',
    answer: 'Yes. The simulator connects to your KamperHub garage, so it loads your real truck and trailer specs automatically. It also pulls in any aftermarket accessories you\'ve added (brush guards, toolboxes, roof racks, auxiliary fuel tanks) and trailer accessories, giving you a realistic simulation based on your actual setup — not generic numbers.',
  },
  {
    question: 'Is the tow simulator free?',
    answer: `The tow simulator is tiered. The free plan includes the full compliance dashboard (GVWR, trailer GVWR, GCWR, towing capacity, tongue weight percentage, sway risk, GCWR donut) on a read-only sample rig so you can see exactly what the simulator does before subscribing. Explorer (${explorerPriceLabel('year')}) unlocks the simulator on your own rig — wizard setup from your garage, axle position slider, and saved scenarios. Pro ($49/year) adds interactive cargo zone editing (move items between front, middle and rear), the weight distribution hitch toggle, the Weight Compliance Report PDF, and unlimited scenarios.`,
  },
  ];
}

// Snippet-optimised FAQ schema for US market
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is a tow simulator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A tow simulator evaluates whether your truck or SUV can safely tow a specific RV or trailer by checking GVWR, GCWR, payload, axle limits, and tongue weight together. It is a compliance and safety tool, not a driving simulation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why does my setup fail even though it is under the tow rating?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Many US towing setups fail because payload capacity or GVWR is exceeded before the maximum tow rating is reached. Tongue weight, passengers, and cargo all count against payload and often become the limiting factor.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does a tow simulator check in the United States?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A US tow simulator checks manufacturer ratings including GVWR, GCWR, payload capacity, axle ratings, and tongue weight to determine whether a towing setup is safe and compliant under real-world conditions.',
      },
    },
  ],
};

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'KamperHub Tow Simulator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '49',
    priceCurrency: 'USD',
    description: 'Pro plan — $49/year',
  },
  description: 'Trailer tow simulator that models weight distribution, sway risk, tongue weight and compliance for American RV and trailer owners.',
  url: 'https://app.kamperhub.com/tow-simulator',
};

export default function TowSimulatorPage() {
  const faqs = buildFaqs();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      {/* Nav */}
      <nav style={{
        backgroundColor: colors.primary,
        padding: '16px 24px',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Link href="/">
            <Image src="/logo.png" alt="KamperHub" width={140} height={50} priority />
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: '20px', fontWeight: '500' }}>Home</Link>
            <Link href="/us/towing-weight-calculator" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: '20px', fontWeight: '500' }}>Weight Calculator</Link>
            <a href={`${APP_URL}/blog`} style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: '20px', fontWeight: '500' }}>Blog</a>
            <a href={`${APP_URL}/signup?redirect=/tow-simulator`} style={{
              padding: '10px 24px',
              backgroundColor: colors.accent,
              color: colors.white,
              textDecoration: 'none',
              fontWeight: '600',
              borderRadius: '8px',
              fontSize: '20px',
            }}>
              Try Free
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        backgroundColor: colors.cream,
        padding: '80px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '800',
            color: colors.darkEarth,
            marginBottom: '16px',
            lineHeight: '1.2',
          }}>
            Tow Simulator — Check If Your Truck Can Safely Tow Your RV or Trailer
          </h1>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '32px' }}>
            Last updated: March 2026 · Reviewed by the KamperHub towing compliance team
          </p>
          <p style={{
            fontSize: '20px',
            color: colors.slate,
            marginBottom: '12px',
            lineHeight: '1.6',
          }}>
            The tow simulator evaluates real-world towing limits by accounting for how weight is actually carried by your truck.
            It checks payload usage, tongue weight, GVWR, and GCWR together to show whether your setup is balanced, safe, and
            within manufacturer ratings — not just theoretically towable. This is not a driving game or animation.
          </p>
          <p style={{
            fontSize: '15px',
            color: colors.slate,
            marginBottom: '32px',
            lineHeight: '1.5',
            fontStyle: 'italic',
          }}>
            This is not a driving simulator and does not rely on advertised tow ratings alone. Built for trailer owners who want to know if their setup stays within its limits — not for entertainment.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`${APP_URL}/signup?redirect=/weights`} style={{
              display: 'inline-block',
              padding: '16px 40px',
              backgroundColor: colors.primary,
              color: colors.white,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '12px',
              fontSize: '20px',
            }}>
              Free Weight Check →
            </a>
            <a href={`${APP_URL}/signup?redirect=/tow-simulator`} style={{
              display: 'inline-block',
              padding: '16px 40px',
              backgroundColor: colors.accent,
              color: colors.white,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '12px',
              fontSize: '20px',
            }}>
              Open the Tow Simulator →
            </a>
          </div>
          <p style={{ fontSize: '14px', color: colors.slate, marginTop: '12px' }}>
            Start with the free weight check on your own rig. The Tow Simulator (Pro) is for owners who need to move cargo, run scenarios, and find a setup that passes.
          </p>
        </div>
      </section>

      {/* What it does */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: colors.darkEarth,
            marginBottom: '16px',
            textAlign: 'center',
          }}>
            What the Tow Simulator Evaluates (GVWR, GCWR, Payload, Tongue Weight)
          </h2>
          <p style={{
            fontSize: '18px',
            color: colors.slate,
            textAlign: 'center',
            marginBottom: '48px',
            lineHeight: '1.6',
          }}>
            A complete picture of your tow setup — not just the numbers, but what they mean for your safety on the road.
          </p>

          {[
            {
              title: 'Visual Weight Distribution',
              description: 'See exactly how weight is distributed across your trailer\'s floor plan. The simulator uses a bird\'s-eye view of your trailer with color-coded loading zones (front, middle, rear) so you can see at a glance whether your load is balanced or dangerously rear-heavy.',
              icon: '📊',
            },
            {
              title: 'Sway Risk Analysis',
              description: 'When your tongue weight percentage drops below the safe range or too much weight sits behind the axle, the simulator flags a SWAY RISK warning. Trailer sway is the leading cause of towing accidents in the US — the simulator helps you prevent it before you leave the driveway.',
              icon: '⚠️',
            },
            {
              title: 'Tongue Weight Breakdown',
              description: 'See exactly how your tongue weight is made up — the trailer\'s base tongue weight spec plus the effect of your cargo placement. Moving a heavy item from the rear to the front of the trailer changes the tongue weight. The simulator shows this in real time.',
              icon: '📐',
            },
            {
              title: 'GCWR Donut Chart',
              description: 'A visual gauge showing how close your combined truck and trailer weight is to the GCWR limit. Green means plenty of room, amber means approaching the limit, red means you\'ve exceeded it. One glance tells you where you stand.',
              icon: '🎯',
            },
            {
              title: 'Cargo Zone Management (Pro)',
              description: 'Add, move, and remove cargo items across your trailer\'s loading zones. Each zone has a weight total and the simulator recalculates everything instantly — tongue weight percentage, sway risk, axle loads — as you make changes. Free users see the sample rig\'s compliance output; loading-zone overlays and live cargo edits unlock with Pro.',
              icon: '📦',
            },
            {
              title: 'Truck Accessories Included',
              description: 'Brush guards, roof racks, toolboxes, auxiliary fuel tanks — the simulator loads your aftermarket accessories from your KamperHub garage and includes them in the weight calculations. No more guessing whether your accessories pushed you over the limit.',
              icon: '🔩',
            },
          ].map((feature, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: '20px',
              marginBottom: '32px',
              padding: '24px',
              backgroundColor: colors.cream,
              borderRadius: '12px',
            }}>
              <div style={{ fontSize: '32px', flexShrink: 0 }}>{feature.icon}</div>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '16px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Calculator vs Simulator */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: colors.darkEarth,
            marginBottom: '48px',
            textAlign: 'center',
          }}>
            Why Tow Ratings Don&apos;t Reflect Real-World Payload
          </h2>

          <div style={{
            backgroundColor: colors.white,
            borderRadius: '12px',
            overflow: 'hidden',
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '16px' }}>
              <thead>
                <tr style={{ backgroundColor: colors.primary }}>
                  <th style={{ padding: '16px 20px', textAlign: 'left', color: colors.white, fontWeight: '600' }}>Feature</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', color: colors.white, fontWeight: '600' }}>Basic Calculator</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', color: colors.white, fontWeight: '600' }}>Tow Simulator</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['GVWR / Trailer GVWR / GCWR check', '✅', '✅'],
                  ['Tongue weight percentage', '✅', '✅'],
                  ['Towing capacity check', '✅', '✅'],
                  ['Visual weight distribution', '—', '✅'],
                  ['Cargo zone management', '—', '✅'],
                  ['Sway risk warnings', '—', '✅'],
                  ['GCWR donut chart', '—', '✅'],
                  ['Aftermarket accessories', '—', '✅'],
                  ['Trailer floor plan view', '—', '✅'],
                  ['Real-time load adjustments', '—', '✅'],
                ].map(([feature, basic, sim], i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '14px 20px', color: colors.darkEarth }}>{feature}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: colors.slate }}>{basic}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: colors.primary, fontWeight: '600' }}>{sim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{
            fontSize: '16px',
            color: colors.slate,
            textAlign: 'center',
            marginTop: '24px',
            lineHeight: '1.6',
          }}>
            The <Link href="/us/towing-weight-calculator" style={{ color: colors.primary, fontWeight: '600' }}>free weight calculator</Link> is
            perfect for a quick compliance check. The tow simulator is for owners who want to understand and optimize their loading — especially
            before long trips, after adding accessories, or when towing close to limits.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: colors.darkEarth,
            marginBottom: '48px',
            textAlign: 'center',
          }}>
            What It Means If Your Setup Fails the Simulation
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
          }}>
            {[
              {
                title: 'Before Buying a Trailer',
                description: 'Will your truck handle the trailer you\'re looking at? Enter the specs and see the full picture before you sign anything. Check GCWR, tongue weight, and whether you\'ll have any payload left for gear.',
                icon: '🛒',
              },
              {
                title: 'Before a Long Trip',
                description: 'You\'re packing for three weeks on the road. Extra water, extra fuel, extra supplies. Will it all fit within your limits? The simulator shows you exactly how much room you have — and where to put it.',
                icon: '🗺️',
              },
              {
                title: 'After Adding Accessories',
                description: 'That new brush guard weighs 140 lbs. The roof rack adds 65 lbs. The auxiliary fuel tank adds 90 lbs of steel before you even fill it. How much payload have you lost? The simulator includes all your aftermarket gear.',
                icon: '🔧',
              },
              {
                title: 'When Towing Near Limits',
                description: 'If your truck\'s towing capacity is close to your trailer\'s GVWR, every pound matters. The simulator helps you find the best loading arrangement to stay within all limits simultaneously.',
                icon: '⚖️',
              },
            ].map((useCase, i) => (
              <div key={i} style={{
                padding: '24px',
                backgroundColor: colors.cream,
                borderRadius: '12px',
              }}>
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{useCase.icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px' }}>
                  {useCase.title}
                </h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: colors.darkEarth,
            marginBottom: '48px',
            textAlign: 'center',
          }}>
            Frequently Asked Questions
          </h2>

          {faqs.map((faq, i) => (
            <div key={i} style={{
              marginBottom: '16px',
              padding: '24px',
              backgroundColor: colors.white,
              borderRadius: '12px',
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '12px', marginTop: 0 }}>
                {faq.question}
              </h3>
              <p style={{ fontSize: '16px', color: colors.slate, lineHeight: '1.7', margin: 0 }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px 24px',
        backgroundColor: colors.primary,
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: colors.white,
            marginBottom: '16px',
          }}>
            Run a Complete RV Weight Check in KamperHub
          </h2>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '32px',
            lineHeight: '1.6',
          }}>
            The only tow simulator built specifically for American trailer and RV owners. Simulate your setup, optimize your loading, and tow with confidence.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`${APP_URL}/signup?redirect=/weights`} style={{
              display: 'inline-block',
              padding: '16px 40px',
              backgroundColor: colors.white,
              color: colors.primary,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '12px',
              fontSize: '20px',
            }}>
              Free Weight Check →
            </a>
            <a href={`${APP_URL}/signup?redirect=/tow-simulator`} style={{
              display: 'inline-block',
              padding: '16px 40px',
              backgroundColor: colors.accent,
              color: colors.white,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '12px',
              fontSize: '20px',
            }}>
              Open the Tow Simulator →
            </a>
          </div>
        </div>
      </section>

      {/* Contextual cross-links */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.darkEarth, marginBottom: '48px', textAlign: 'center' }}>
            Related Weight &amp; Towing Tools
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            <Link href="/us/towing-weight-calculator" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '24px', backgroundColor: colors.cream, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}`, height: '100%' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                  Free Weight Calculator
                </h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  Quick pass/fail check on your GVWR, GCWR, towing capacity and tongue weight. Start here if you just need to know whether your combination is within limits.
                </p>
              </div>
            </Link>
            <Link href="/us/trailer-weight-distribution-guide" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '24px', backgroundColor: colors.cream, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}`, height: '100%' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                  Weight Distribution Guide
                </h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  Learn the theory behind loading zones — where heavy, medium and light items should go, and why. The guide behind the simulator.
                </p>
              </div>
            </Link>
            <Link href="/us/overweight-trailer-fines" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '24px', backgroundColor: colors.cream, borderRadius: '12px', borderLeft: '4px solid #ef4444', height: '100%' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                  Overweight Fines by State
                </h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  What happens when you get it wrong. State-by-state fines, DOT weigh station process, and why your insurance might not cover you.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer links */}
      <section style={{ padding: '48px 24px', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/us/towing-weight-calculator" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
              Weight Calculator →
            </Link>
            <Link href="/us/trailer-weight-distribution-guide" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
              Weight Distribution Guide →
            </Link>
            <Link href="/us/overweight-trailer-fines" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
              Overweight Trailer Fines →
            </Link>
            <Link href="/us/rv-trip-planner" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>
              Trip Planner →
            </Link>
          </div>
        </div>
      </section>

      <ArticleLinks set="usTowing" />

      {/* Footer */}
      <footer style={{ padding: '24px', backgroundColor: colors.primary, textAlign: 'center' }}>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>
          © {new Date().getFullYear()} KamperHub. All rights reserved. |{' '}
          <Link href="/legal/privacy" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Privacy</Link> |{' '}
          <Link href="/legal/terms" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Terms</Link>
        </p>
      </footer>
    </>
  );
}
