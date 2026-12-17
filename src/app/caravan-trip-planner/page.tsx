import type { Metadata } from 'next';
import Image from 'next/image';
import ArticleLinks from '@/components/ArticleLinks';
import Link from 'next/link';
import { explorerPriceLabel } from '@/lib/explorerPrice';

export const revalidate = 3600;

const APP_URL = 'https://app.kamperhub.com';

export const metadata: Metadata = {
  title: 'Caravan Trip Planner Australia | Route Planning, Fuel Stops & Free Camping — KamperHub',
  description: 'Plan your caravan trip across Australia. Route planning with fuel stops, weather, free camping, fatigue management and trip budgets.',
  keywords: 'caravan trip planner australia, road trip planner caravan, camping trip planner, caravan route planner, caravan fuel planner, free camping finder australia',
  openGraph: {
    title: 'Caravan Trip Planner Australia — KamperHub',
    description: 'Smart route planning with fuel stops, weather, free camping, packing lists, and budgets for Australian caravan travellers.',
    url: 'https://kamperhub.com/caravan-trip-planner',
    siteName: 'KamperHub',
    locale: 'en_AU',
    type: 'website',
    images: [{ url: 'https://kamperhub.com/logo-banner.jpg', width: 1200, height: 630, alt: 'KamperHub Caravan Trip Planner' }],
  },
  alternates: {
    canonical: 'https://kamperhub.com/caravan-trip-planner',
  },
};

const colors = {
  primary: '#6b8e6b',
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
    question: 'Is the KamperHub trip planner free?',
    answer: `The route planner is available on the free plan, including route mapping, weather forecasts, and the free camping finder. You can plan a route of any length and save one trip with up to 3 stops, counting the start and finish. Explorer (${explorerPriceLabel('year')}) adds unlimited saved trips, packing lists and the meal planner. Pro ($49/year) adds trip budgets and expense tracking.`,
  },
  {
    question: 'Does KamperHub work for outback and remote travel?',
    answer: 'Yes. KamperHub\'s fuel planning feature is specifically designed for remote Australian travel. It analyses your route against your vehicle\'s fuel range and warns you about gaps between fuel stations. The Trip Advisor identifies where you need to carry extra fuel and suggests jerry can configurations for remote stretches.',
  },
  {
    question: 'Can I find free camping spots along my route?',
    answer: 'Yes. KamperHub\'s free camping finder uses OpenStreetMap data to locate free and low-cost campsites across Australia. You can filter by amenities — pet-friendly, powered sites, toilets, water, showers, and caravan access. Found a good spot? Add it directly to your trip as a waypoint.',
  },
  {
    question: 'Does KamperHub calculate fuel costs for my trip?',
    answer: 'Yes. KamperHub estimates fuel costs based on your vehicle\'s fuel consumption rate, the distance of your route, and current fuel prices. It also helps you plan fuel stops along the route, showing the distance between stations and flagging any gaps that exceed your vehicle\'s range.',
  },
  {
    question: 'Can I share my trip plan with my travel partner?',
    answer: 'Yes, on Explorer and Pro. Trip summaries can be shared via email directly from the app. The summary includes your route, waypoints, overnight stops, weather forecast, and key trip statistics. You can also share a trip with anyone who has a KamperHub account, and they can view it in their own app.',
  },
  {
    question: 'How does fatigue management work?',
    answer: 'During the trip planning wizard, you set your preferred maximum driving time per day and break intervals. KamperHub calculates where you\'ll need to stop for the night based on these settings and suggests overnight stop locations along your route. This ensures your trip plan is realistic and accounts for driver fatigue.',
  },
  ];
}

// Snippet-optimised FAQ schema — tightly phrased for featured snippets and PAA
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why does caravan trip planning differ from car trip planning?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Caravan trip planning differs because towing increases fuel consumption, braking distance, and travel time. Routes and daily distances must be shorter and safer.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can a caravan trip planner help avoid unsafe driving days?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. A caravan-specific trip planner helps space fuel stops, limit long driving days, and account for towing constraints.',
      },
    },
    {
      '@type': 'Question',
      name: 'Should I check weights before planning a caravan trip?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Checking weights before planning ensures your caravan setup is within manufacturer limits and prevents route or fuel planning issues caused by overweight or unsafe configurations.',
      },
    },
  ],
};

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'KamperHub Caravan Trip Planner',
  applicationCategory: 'TravelApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'AUD',
  },
  description: 'Caravan trip planner for Australia with route planning, fuel stops, weather forecasts, free camping finder, packing lists, and trip budgets.',
  url: 'https://app.kamperhub.com/route-planner',
};

export default function CaravanTripPlannerPage() {
  const faqs = buildFaqs();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />

      {/* Nav */}
      <nav className="guide-nav" style={{ backgroundColor: colors.primary, padding: '16px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/"><Image src="/logo.png" alt="KamperHub" width={140} height={50} priority /></Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: '20px', fontWeight: '500' }}>Home</Link>
            <Link href="/caravan-towing-weight-calculator" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: '20px', fontWeight: '500' }}>Weight Calculator</Link>
            <Link href="/tow-simulator" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: '20px', fontWeight: '500' }}>Tow Simulator</Link>
            <a href={`${APP_URL}/signup?redirect=/route-planner`} style={{ padding: '10px 24px', backgroundColor: colors.accent, color: colors.white, textDecoration: 'none', fontWeight: '600', borderRadius: '8px', fontSize: '20px' }}>Try Free</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: colors.cream, padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: '800', color: colors.darkEarth, marginBottom: '16px', lineHeight: '1.2' }}>
            Caravan Trip Planner — Plan Safe Routes, Fuel Stops and Travel Days
          </h1>
          <p style={{ fontSize: '20px', color: colors.slate, marginBottom: '16px', lineHeight: '1.6' }}>
            Planning a caravan trip around towing limits helps prevent fatigue, breakdowns, and safety risks.
            Towing increases fuel use, braking distance, and travel time, which means routes and daily distances need
            to be shorter than normal car trips. KamperHub accounts for these towing constraints — fuel stops, weather,
            free camping, packing lists and budgets, all in one app.
          </p>
          <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '32px' }}>
            Last updated: December 2026
          </p>
          <a href={`${APP_URL}/signup?redirect=/route-planner`} style={{
            display: 'inline-block', padding: '16px 40px', backgroundColor: colors.primary, color: colors.white,
            textDecoration: 'none', fontWeight: '700', borderRadius: '12px', fontSize: '20px',
          }}>
            Start Planning Free →
          </a>
          <p style={{ fontSize: '14px', color: colors.slate, marginTop: '12px' }}>
            Route planner and free camping finder included on the free plan.
          </p>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.darkEarth, marginBottom: '48px', textAlign: 'center' }}>
            Route Planning With Fuel Stops and Realistic Travel Times
          </h2>

          {[
            {
              title: 'Smart Route Planning',
              description: 'Enter your start point, destination, and any stops along the way. KamperHub calculates the best route, total distance, driving time, and fuel requirements. The route planner accounts for your vehicle and caravan combination — not just a car.',
              icon: '🗺️',
            },
            {
              title: 'Fuel Stop Planning',
              description: 'KamperHub analyses your route against your vehicle\'s fuel range and shows where you\'ll need to refuel. For remote stretches where fuel stations are far apart, the Trip Advisor warns you and suggests carrying extra fuel. Never get caught short in the outback.',
              icon: '⛽',
            },
            {
              title: 'Free Camping Finder',
              description: 'Discover free and low-cost campsites across Australia using crowd-sourced OpenStreetMap data. Filter by amenities: pet-friendly, powered, toilets, water, showers, and caravan access. Add campsites directly to your trip as waypoints.',
              icon: '🏕️',
            },
            {
              title: 'Weather Forecasts',
              description: 'See the weather forecast for each waypoint on your trip. Plan around extreme heat, storms, or cold snaps. Weather data comes from Open-Meteo — free, accurate, and updated regularly.',
              icon: '🌤️',
            },
            {
              title: 'Fatigue Management',
              description: 'Set your preferred maximum driving hours and break intervals. KamperHub calculates where you\'ll need overnight stops based on your fatigue settings and suggests suitable locations along the route. Plan realistic travel days, not marathon drives.',
              icon: '😴',
            },
            {
              title: 'Trip Advisor',
              description: 'An intelligent assistant that analyses your complete trip and provides prioritised suggestions. It checks fuel gaps, identifies stretches without accommodation, flags weather concerns, and recommends adjustments — all before you leave.',
              icon: '💡',
            },
            {
              title: 'Packing Lists',
              description: 'Choose from 50+ packing templates organised by trip type — beach holiday, outback adventure, winter trip, and more. Assign items to specific travellers, check off as you pack, and get reminder emails before departure. Never forget the essentials.',
              icon: '✅',
            },
            {
              title: 'Trip Budgets & Expenses',
              description: 'Set a trip budget with categories for fuel, accommodation, food, activities, and more. KamperHub auto-estimates your fuel costs based on distance and consumption. Track expenses as you travel and see exactly where your money goes.',
              icon: '💰',
            },
          ].map((feature, i) => (
            <div key={i} style={{
              display: 'flex', gap: '20px', marginBottom: '32px', padding: '24px',
              backgroundColor: colors.cream, borderRadius: '12px',
            }}>
              <div style={{ fontSize: '32px', flexShrink: 0 }}>{feature.icon}</div>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>{feature.title}</h3>
                <p style={{ fontSize: '16px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why this isn't a generic trip planner */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.darkEarth, marginBottom: '16px', textAlign: 'center' }}>
            Why Caravan Trips Need Different Planning to Car Trips
          </h2>
          <p style={{ fontSize: '18px', color: colors.slate, textAlign: 'center', marginBottom: '48px', lineHeight: '1.6' }}>
            Caravan trips require different planning because towing changes how your vehicle performs.
            Acceleration is slower, fuel consumption is higher, and safe stopping distances increase.
            Ignoring these factors can lead to rushed days, unsafe driving conditions, and increased
            mechanical stress on your vehicle and caravan.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <div style={{ padding: '24px', backgroundColor: colors.white, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}` }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                Fuel Range with a Caravan
              </h3>
              <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                Towing a caravan increases fuel consumption by 30–50%. KamperHub calculates fuel stops based on your
                actual towing consumption rate — not your vehicle&apos;s highway figure. Critical for remote outback stretches
                where the next fuel stop might be 400 km away.
              </p>
            </div>
            <div style={{ padding: '24px', backgroundColor: colors.white, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}` }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                Weight-Aware Route Planning
              </h3>
              <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                Your vehicle and caravan specs travel with your trip. KamperHub knows your combination&apos;s weight limits,
                fuel tank size, and towing capacity — so trip planning starts from your actual setup, not assumptions.
                Pair with the <Link href="/caravan-towing-weight-calculator" style={{ color: colors.primary, fontWeight: '600' }}>weight calculator</Link> to check compliance before you leave.
              </p>
            </div>
            <div style={{ padding: '24px', backgroundColor: colors.white, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}` }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>
                Long-Rig Safe Stops
              </h3>
              <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                Not every rest stop or campsite can fit a vehicle and caravan. KamperHub&apos;s free camping finder filters
                for caravan access, and overnight stop suggestions account for the fact that you&apos;re not driving a hatchback.
                Find caravan parks, free camps, and rest areas that actually work for your rig.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.darkEarth, marginBottom: '48px', textAlign: 'center' }}>
            Avoid Long or Unsafe Days When Towing
          </h2>

          {[
            { step: '1', title: 'Set up your rig', description: 'Select your tow vehicle and caravan from the database. KamperHub loads fuel consumption, tank size, and towing specs automatically.' },
            { step: '2', title: 'Plan your route', description: 'Enter your departure point, destination, and any waypoints. Set your departure date and fatigue preferences (max driving hours, break intervals).' },
            { step: '3', title: 'Review the Trip Advisor', description: 'KamperHub analyses your route and provides suggestions — fuel gap warnings, overnight stop recommendations, weather alerts, and accommodation options.' },
            { step: '4', title: 'Add accommodation & points of interest', description: 'Search for caravan parks, free camping spots, and points of interest along your route. Add them as waypoints with one click.' },
            { step: '5', title: 'Pack and prepare', description: 'Use packing list templates, assign items to travellers, create a trip budget, and run through the pre-departure checklist. Share the trip summary with your travel partner via email.' },
            { step: '6', title: 'Hit the road', description: 'Open navigation from the trip summary to start your journey. Track expenses as you travel. Mark the trip as complete when you get home and see your travel stats.' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '20px', marginBottom: '24px', alignItems: 'flex-start' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', backgroundColor: colors.primary, color: colors.white,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '700', flexShrink: 0,
              }}>{item.step}</div>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>{item.title}</h3>
                <p style={{ fontSize: '16px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What's included per plan */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.darkEarth, marginBottom: '48px', textAlign: 'center' }}>
            What&apos;s Included
          </h2>

          <div style={{ backgroundColor: colors.cream, borderRadius: '12px', overflowX: 'auto' }}>
            <table className="guide-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '16px' }}>
              <thead>
                <tr style={{ backgroundColor: colors.primary }}>
                  <th style={{ padding: '16px 20px', textAlign: 'left', color: colors.white, fontWeight: '600' }}>Feature</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', color: colors.white, fontWeight: '600' }}>Free</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', color: colors.white, fontWeight: '600' }}>Explorer {explorerPriceLabel('yr')}</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', color: colors.white, fontWeight: '600' }}>Pro $49/yr</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Route planner', '✅', '✅', '✅'],
                  ['Free camping finder', '✅', '✅', '✅'],
                  ['Weather forecasts', '✅', '✅', '✅'],
                  ['Trip journal & Follow along', '✅', '✅', '✅'],
                  ['Trips saved for no signal', '✅', '✅', '✅'],
                  ['Fuel & trip cost calculators', '—', '✅', '✅'],
                  ['Saved trips', '1', 'Unlimited', 'Unlimited'],
                  ['Packing lists (50+ templates)', '—', '✅', '✅'],
                  ['Meal planner & grocery list', '—', '✅', '✅'],
                  ['Itinerary emailed to travellers', '—', '✅', '✅'],
                  ['Traveller profiles', '1', '2', 'Unlimited'],
                  ['Trip budgets & expenses', '—', '—', '✅'],
                  ['Pre-departure checklists', '—', '—', '✅'],
                  ['Rig Report (weight checks)', 'Results', 'Results', 'Results + figures'],
                  ['Tow simulator', 'Read-only', '✅', '✅'],
                  ['Household sharing (up to 5)', '—', '—', '✅'],
                ].map(([feature, free, explorer, pro], i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #e5e5e5' }}>
                    <td style={{ padding: '14px 20px', color: colors.darkEarth }}>{feature}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: colors.slate }}>{free}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: colors.slate }}>{explorer}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: colors.primary, fontWeight: '600' }}>{pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.darkEarth, marginBottom: '48px', textAlign: 'center' }}>
            Frequently Asked Questions
          </h2>
          {faqs.map((faq, i) => (
            <div key={i} style={{ marginBottom: '16px', padding: '24px', backgroundColor: colors.white, borderRadius: '12px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '12px', marginTop: 0 }}>{faq.question}</h3>
              <p style={{ fontSize: '16px', color: colors.slate, lineHeight: '1.7', margin: 0 }}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.primary, textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: colors.white, marginBottom: '16px' }}>
            Plan Your Next Caravan Trip With KamperHub
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.85)', marginBottom: '32px', lineHeight: '1.6' }}>
            Route planning, fuel stops, free camping, weather, packing lists and budgets — all in one app.
            Built for Australian caravan travellers.
          </p>
          <a href={`${APP_URL}/signup?redirect=/route-planner`} style={{
            display: 'inline-block', padding: '16px 48px', backgroundColor: colors.accent, color: colors.white,
            textDecoration: 'none', fontWeight: '700', borderRadius: '12px', fontSize: '20px',
          }}>
            Start Planning Free →
          </a>
        </div>
      </section>

      {/* Contextual cross-links */}
      <section style={{ padding: '80px 24px', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '700', color: colors.darkEarth, marginBottom: '16px', textAlign: 'center' }}>
            Plan the Trip. Check the Weight. Hit the Road.
          </h2>
          <p style={{ fontSize: '18px', color: colors.slate, textAlign: 'center', marginBottom: '48px', lineHeight: '1.6' }}>
            Trip planning works best after you&apos;ve verified your towing setup is safe and legal.
            Check your weights first, then plan your route with confidence.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            <Link href="/caravan-towing-weight-calculator" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '24px', backgroundColor: colors.cream, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}`, height: '100%' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>Free Weight Calculator</h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  Check your GVM, ATM, GCM, towing capacity and towball weight before you leave. Free to use.
                </p>
              </div>
            </Link>
            <Link href="/tow-simulator" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '24px', backgroundColor: colors.cream, borderRadius: '12px', borderLeft: `4px solid ${colors.primary}`, height: '100%' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>Tow Simulator</h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  Visualise your weight distribution and sway risk. Experiment with loading before you pack.
                </p>
              </div>
            </Link>
            <Link href="/caravan-overweight-fines-australia" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '24px', backgroundColor: colors.cream, borderRadius: '12px', borderLeft: '4px solid #ef4444', height: '100%' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.darkEarth, marginBottom: '8px', marginTop: 0 }}>Overweight Fines</h3>
                <p style={{ fontSize: '15px', color: colors.slate, lineHeight: '1.6', margin: 0 }}>
                  State-by-state penalties for overloaded caravans. Know the risks before you travel.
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
            <Link href="/caravan-towing-weight-calculator" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>Weight Calculator →</Link>
            <Link href="/tow-simulator" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>Tow Simulator →</Link>
            <Link href="/caravan-weight-distribution-guide" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>Weight Distribution Guide →</Link>
            <Link href="/caravan-overweight-fines-australia" style={{ color: colors.primary, textDecoration: 'none', fontSize: '16px', fontWeight: '500' }}>Overweight Fines by State →</Link>
          </div>
        </div>
      </section>

      <ArticleLinks set="auTrips" />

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
