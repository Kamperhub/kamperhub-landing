'use client';

import { useState, useEffect } from 'react';
import ArticleLinks from '@/components/ArticleLinks';
import Image from 'next/image';
import {
  Map, Scale, ChevronDown, Check, Menu, X, Battery, Gauge, ArrowRight, Download, Package, AlertTriangle, Timer,
} from 'lucide-react';
import { explorerPriceLabel, explorerMonthlyEquivalentLabel } from '@/lib/explorerPrice';
import TutorialVideos from '@/components/TutorialVideos';
import { HomeHero, HomeShowcase, HomeWhatsNew, HomeVoices } from '@/components/home/HomeSections';

// Brand Colors - Bush Meets Coast palette
const colors = {
  primary: '#6b8e6b',       // Sage Green
  primaryLight: '#7fa37f',
  primaryDark: '#5a7a5a',
  secondary: '#3d8b8b',     // Ocean Teal
  accent: '#c97b5d',        // Terracotta
  cream: '#fdfbf7',         // Beach Cream
  sand: '#e8dcc4',          // Sandstone
  driftwood: '#a68b6a',     // Driftwood
  darkEarth: '#3d3229',     // Dark Earth
  slate: '#5a6672',         // Slate
  white: '#FFFFFF',
  // Icon tones: one brand trio instead of a rainbow. `ink` is the darker shade
  // used for text so link copy stays readable on white.
  tone: {
    sage: { icon: '#5a7a5a', ink: '#4f6f4f', tint: '#eef3ee' },
    teal: { icon: '#3d8b8b', ink: '#2f6f6f', tint: '#eaf4f4' },
    clay: { icon: '#c97b5d', ink: '#a85f43', tint: '#fbf1ec' },
  },
  gray: {
    50: '#fdfbf7',
    100: '#e8dcc4',
    200: '#d4c9b0',
    300: '#a68b6a',
    400: '#8a7a62',
    500: '#5a6672',
    600: '#4a5560',
    700: '#3d3229',
    800: '#2d2520',
    900: '#1a1512',
  }
};

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [guideEmail, setGuideEmail] = useState('');
  // Explorer price switches from $10/yr to $19/yr at midnight AEST 1 Oct 2026 —
  // see src/lib/explorerPrice.ts. Recomputed on every render so it flips live.
  const explorerBare = explorerPriceLabel('bare');
  const explorerYear = explorerPriceLabel('year');
  const explorerYr = explorerPriceLabel('yr');
  const explorerMonthly = explorerMonthlyEquivalentLabel();
  const [guideStatus, setGuideStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [guideError, setGuideError] = useState('');

  // Handle #hash scrolling for client-side rendered page
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      // Small delay to ensure DOM is rendered
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }
  }, []);

  const handleGuideSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideEmail || guideStatus === 'loading') return;

    setGuideStatus('loading');
    setGuideError('');

    try {
      const res = await fetch('https://app.kamperhub.com/api/ebooks/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: guideEmail,
          slug: 'weight-compliance-made-simple',
          source: 'landing-page',
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Something went wrong');
      }

      setGuideStatus('success');
    } catch (err) {
      setGuideStatus('error');
      setGuideError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  // Mirrors FREE_/EXPLORER_/PRO_FEATURES in kamperhub-app src/lib/planLimits.ts.
  // Change both together, and keep every line true of the live app.
  const plans = [
    {
      name: 'Free',
      price: '$0',
      priceDetail: 'Free forever',
      color: '#6b7280',
      bg: '#f9fafb',
      border: '#e5e7eb',
      badge: null,
      features: [
        'Your Rig Report, with a result for every weight check',
        'Tow Simulator on your own rig (read-only)',
        'Plan any route, save 1 trip (up to 3 stops, start and finish included)',
        'Trip journal and Follow along',
        'Free camping, rest areas and Explore (daily search limit)',
        '1 vehicle, 1 caravan and 2 gear items',
        'Power setup and basic calculators',
      ],
      cta: 'Get Started Free',
      ctaBg: '#6b7280',
      maintenance: false,
    },
    {
      name: 'Explorer',
      price: explorerBare,
      priceDetail: `${explorerYear} — ${explorerMonthly}`,
      color: colors.primary,
      bg: colors.white,
      border: '#e5e7eb',
      badge: null,
      features: [
        'Everything in Free, plus:',
        'Save and share unlimited trips, any length',
        'Journeys: link trips into one long trip',
        'Itinerary emailed to all your travellers',
        'Packing lists (50+ templates) and the meal planner',
        'Unlimited vehicles and caravans',
        'Tow Simulator: build and save your own setups',
        '10 gear items and 2 travellers',
        'Fuel and trip cost calculators',
      ],
      cta: `Get Explorer — ${explorerYr}`,
      ctaBg: colors.primary,
      maintenance: false,
    },
    {
      name: 'Pro',
      price: '$49',
      priceDetail: '$49/year — full access to everything',
      color: '#7c3aed',
      bg: colors.white,
      border: '#7c3aed',
      badge: 'Full access',
      features: [
        'Everything in Explorer, plus:',
        'The kilograms behind your Rig Report, check by check',
        'The fix plan: what to move, and where',
        'Front and rear axle loads',
        'A PDF of your weight check, and a weighbridge record',
        'Accessories counted in your weights',
        'Fuel stops planner and pre-departure checklists',
        'Expenses and trip budgets',
        'Household sharing (up to 5)',
        'Unlimited gear and travellers',
      ],
      cta: 'Get Pro — $49/yr',
      ctaBg: '#7c3aed',
      maintenance: false,
    },
  ];

  const faqs = [
    {
      q: 'Is there a free plan?',
      a: `Yes, and it stays free. You get your Rig Report, the trip journal, free camping and rest areas, one vehicle and one caravan, and basic calculators. You can plan a route of any length and save one trip with up to 3 stops, counting the start and finish. No credit card needed.`
    },
    {
      q: 'What is the Rig Report?',
      a: 'Add your tow vehicle and caravan and KamperHub checks them against the weight limits that matter, including GVM, GCM, ATM, towing capacity and towball weight. Free shows a result for every check. Pro adds how many kilograms you have to spare or are over, and what to move. It is a guide based on the figures you enter, so confirm on a weighbridge.'
    },
    {
      q: 'What\'s the difference between Explorer and Pro?',
      a: `Explorer (${explorerYear}) is for trips: save and share as many as you like, link them into journeys, email the itinerary, and use packing lists and the meal planner. Pro ($49/year) adds the detail on your weights: the kilograms behind every check, the fix plan, axle loads and a PDF. It also includes expenses and budgets, pre-departure checklists and household sharing for up to 5.`
    },
    {
      q: 'Does it work with no signal?',
      a: 'Your saved trips do. When you open KamperHub with signal, trips on the road or starting in the next 30 days are saved on your phone, including stops, bookings and notes. You can write journal posts and add expenses offline, and they send when you are back in range. Planning a new route needs signal.'
    },
    {
      q: 'Can family follow our trip?',
      a: 'Yes, on every plan. Post notes and photos in your trip journal and share one private link. Family do not need an account, and can choose to get a morning email when you post. Your start and finish are never shown, and there is no live location.'
    },
    {
      q: 'How do I share a trip with someone?',
      a: 'On Explorer and Pro you can share a trip with anyone who has a KamperHub account, and they can view it in their own app. Pro also has household sharing for up to 5 people, so you can share your garage, trips and inventory.'
    },
    {
      q: 'What vehicles and caravans are supported?',
      a: 'The Australian catalogue has more than 170 tow vehicle models and 440 caravan models, with weights filled in for you. If yours isn\'t listed, you can enter your own figures.'
    },
    {
      q: 'How does the Free Camping finder work?',
      a: 'Search a town or use your location to see campsites and rest areas across Australia, including about 4,000 government rest areas. Filter by toilets, water, pets or caravan access and add a stop to your trip. The data comes from government sources and OpenStreetMap, so check the signs when you arrive.'
    },
    {
      q: 'Is there a mobile app?',
      a: 'KamperHub runs in your browser on any phone, tablet or computer. Add it to your home screen and it opens like an app. There is nothing to download from an app store.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes, from your account settings. You keep access until the end of the period you have paid for.'
    },
    {
      q: 'What happens to my data?',
      a: 'Your data is sent over an encrypted connection and kept behind your login. We use a few services to run KamperHub, such as Stripe for payments and Google Maps for routes. If you use the itinerary email, your trip details go to our AI provider to write it. Our Privacy Policy explains how we handle your information.'
    },
    {
      q: 'How do I get support?',
      a: 'Use the chat button in the app or email info@kamperhub.com. We aim to reply within 24 to 48 hours.'
    }
  ];
  const APP_URL = 'https://app.kamperhub.com';

  return (
    <div className="kh-home" style={{ minHeight: '100vh', backgroundColor: colors.white }}>
      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a
              }
            }))
          })
        }}
      />
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.cream,
        borderBottom: `1px solid ${colors.sand}`,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Image
              src="/logo-hd.png"
              alt="KamperHub"
              width={140}
              height={47}
              style={{ borderRadius: '8px' }}
              priority
            />
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '22px' }}>
            <a href="#features" style={{ color: '#3d3229', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Features</a>
            <a href={`${APP_URL}/find-my-plan`} style={{
              color: colors.white,
              backgroundColor: '#1f3a2c',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '14px',
              padding: '6px 14px',
              borderRadius: '100px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <Timer size={14} /> 30-Sec Quiz
            </a>
            <a href="#pricing" style={{ color: '#3d3229', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Pricing</a>
            <a href={`${APP_URL}/blog`} style={{ color: '#3d3229', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Blog</a>
            <a href="https://shop.kamperhub.com" style={{ color: '#3d3229', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Shop</a>
            <a href={`${APP_URL}/library`} style={{ color: '#3d3229', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Bookshelf</a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '8px' }}>
              <a href={`${APP_URL}/login`} style={{
                padding: '8px 18px',
                color: colors.darkEarth,
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
                borderRadius: '8px',
                border: '1px solid #a68b6a',
              }}>
                Log In
              </a>
              <a href={`${APP_URL}/signup`} style={{
                padding: '8px 18px',
                backgroundColor: '#1f3a2c',
                color: colors.white,
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '15px',
                borderRadius: '8px',
              }}>
                Sign Up
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              style={{ padding: '8px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: colors.darkEarth }}
            >
              {mobileMenuOpen ? <X size={24} color={colors.darkEarth} /> : <Menu size={24} color={colors.darkEarth} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ padding: '16px 24px', borderTop: '1px solid #e8dcc4', backgroundColor: colors.cream }}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', padding: '12px 0', color: colors.darkEarth, textDecoration: 'none' }}>Features</a>
            <a href={`${APP_URL}/find-my-plan`} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              margin: '8px 0',
              padding: '8px 16px',
              color: colors.white,
              backgroundColor: '#1f3a2c',
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '100px',
              fontSize: '14px',
            }}>
              <Timer size={16} /> 30-Sec Quiz
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', padding: '12px 0', color: colors.darkEarth, textDecoration: 'none' }}>Pricing</a>
            <a href={`${APP_URL}/blog`} style={{ display: 'block', padding: '12px 0', color: colors.darkEarth, textDecoration: 'none' }}>Blog</a>
            <a href="https://shop.kamperhub.com" style={{ display: 'block', padding: '12px 0', color: colors.darkEarth, textDecoration: 'none' }}>Shop</a>
            <a href={`${APP_URL}/library`} style={{ display: 'block', padding: '12px 0', color: colors.darkEarth, textDecoration: 'none' }}>Bookshelf</a>
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <a href={`${APP_URL}/login`} style={{
                flex: 1,
                padding: '12px',
                textAlign: 'center' as const,
                color: colors.darkEarth,
                textDecoration: 'none',
                fontWeight: '600',
                border: '1px solid #a68b6a',
                borderRadius: '8px',
              }}>Log In</a>
              <a href={`${APP_URL}/signup`} style={{
                flex: 1,
                padding: '12px',
                textAlign: 'center' as const,
                backgroundColor: '#1f3a2c',
                color: colors.white,
                textDecoration: 'none',
                fontWeight: '700',
                borderRadius: '8px',
              }}>Sign Up</a>
            </div>
          </div>
        )}
      </nav>

      <HomeHero />

      <HomeShowcase />

      <HomeWhatsNew />

      {/* Tutorial videos — click-to-play, nothing loads from YouTube until play */}
      <TutorialVideos />

      <HomeVoices />

      {/* Tools & Guides Section */}
      <section style={{ padding: '80px 0', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: colors.gray[900] }}>
            Free Tools &amp; Guides
          </h2>
          <p style={{ textAlign: 'center', color: colors.gray[500], margin: '0 auto 40px', fontSize: '18px', maxWidth: '640px', lineHeight: 1.6 }}>
            Guides and calculators to help you load, tow and camp with confidence.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px' }}>
            {[
              { title: 'Weight calculator', description: 'Check GVM, ATM, GCM and towball weight', href: '/caravan-towing-weight-calculator', icon: Scale, tone: colors.tone.sage },
              { title: 'Tow Simulator', description: 'See what happens when you move the load', href: '/tow-simulator', icon: Gauge, tone: colors.tone.clay },
              { title: 'Trip planner', description: 'Route, fuel stops, weather and budget', href: '/caravan-trip-planner', icon: Map, tone: colors.tone.teal },
              { title: 'Weight distribution guide', description: 'Where the heavy things should go', href: '/caravan-weight-distribution-guide', icon: Package, tone: colors.tone.sage },
              { title: 'Overweight fines by state', description: 'Penalties, inspections and insurance', href: '/caravan-overweight-fines-australia', icon: AlertTriangle, tone: colors.tone.clay },
              { title: 'Power System Planner', description: 'Size your solar panels and batteries', href: `${APP_URL}/tools/solar`, icon: Battery, tone: colors.tone.teal },
            ].map((tool) => (
              <a key={tool.href} href={tool.href} style={{
                display: 'flex', alignItems: 'center', gap: '14px', padding: '16px', backgroundColor: colors.white,
                borderRadius: '12px', textDecoration: 'none', border: `1px solid ${colors.sand}`,
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
                  backgroundColor: tool.tone.tint, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <tool.icon size={22} color={tool.tone.icon} />
                </div>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', color: colors.gray[900], marginBottom: '2px' }}>{tool.title}</h3>
                  <p style={{ fontSize: '14px', color: colors.gray[500], lineHeight: '1.45', margin: 0 }}>{tool.description}</p>
                </div>
              </a>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: colors.gray[500], fontSize: '15px', lineHeight: 1.6, margin: '28px auto 0', maxWidth: '760px' }}>
            Also in the app: tyre pressures, fridge, gas, water and travel time calculators, packing lists, pre-departure checks,
            expenses and budgets, public toilets and dump points.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '80px 0', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: colors.gray[900] }}>
            Pick the plan that fits
          </h2>
          <p style={{ textAlign: 'center', color: colors.gray[500], marginBottom: '24px', fontSize: '18px' }}>
            Start free, upgrade when you need more
          </p>

          {/* 30-sec quiz nudge — wizard-style onboarding */}
          <div style={{
            maxWidth: '640px',
            margin: '0 auto 48px',
            padding: '16px 24px',
            backgroundColor: colors.cream,
            borderRadius: '12px',
            border: `1px solid ${colors.sand}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}>
            <div style={{ flex: '1 1 280px', minWidth: '240px' }}>
              <p style={{
                fontSize: '15px',
                fontWeight: '700',
                color: colors.darkEarth,
                margin: '0 0 2px',
              }}>
                Not sure which plan fits your setup?
              </p>
              <p style={{ fontSize: '13px', color: colors.slate, margin: 0, lineHeight: '1.4' }}>
                Answer 6 quick questions and we'll match you to a plan.
              </p>
            </div>
            <a href={`${APP_URL}/find-my-plan`} style={{
              padding: '12px 22px',
              backgroundColor: colors.accent,
              color: colors.white,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '10px',
              fontSize: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              whiteSpace: 'nowrap',
            }}>
              <Timer size={16} />
              Take the quiz
              <ArrowRight size={16} />
            </a>
          </div>

          {/* 3-Tier Pricing Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            alignItems: 'stretch',
          }}>
            {plans.map((plan, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: plan.bg,
                  borderRadius: '24px',
                  padding: '32px',
                  boxShadow: plan.badge ? '0 10px 40px rgba(56, 102, 65, 0.2)' : '0 4px 20px rgba(0,0,0,0.08)',
                  border: plan.badge ? `3px solid ${plan.border}` : `1px solid ${plan.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  opacity: plan.maintenance ? 0.75 : 1,
                }}
              >
                {plan.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: plan.color,
                    color: colors.white,
                    padding: '6px 20px',
                    borderRadius: '100px',
                    fontSize: '12px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    whiteSpace: 'nowrap',
                  }}>
                    {plan.badge}
                  </div>
                )}
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: plan.color,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '4px',
                  }}>
                    {plan.name}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '4px' }}>
                    {plan.maintenance ? (
                      <span style={{ fontSize: '28px', fontWeight: '800', color: colors.gray[500] }}>Under Maintenance</span>
                    ) : (
                      <>
                        <span style={{ fontSize: '48px', fontWeight: '800', color: colors.gray[900] }}>{plan.price}</span>
                        {plan.name !== 'Free' && <span style={{ fontSize: '16px', color: colors.gray[500] }}>/year</span>}
                      </>
                    )}
                  </div>
                  <p style={{ color: colors.gray[500], fontSize: '14px', marginTop: '4px' }}>
                    {plan.priceDetail}
                  </p>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', flex: 1 }}>
                  {plan.features.map((feature, fi) => (
                    <li key={fi} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      lineHeight: '1.45',
                      padding: '6px 0',
                      fontSize: '14px',
                    }}>
                      {fi === 0 && feature.startsWith('Everything') ? (
                        <span style={{ color: plan.color, fontWeight: '600', fontSize: '13px' }}>{feature}</span>
                      ) : (
                        <>
                          <Check size={16} color={plan.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ color: colors.gray[700] }}>{feature}</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
                {plan.maintenance ? (
                  <div
                    aria-disabled="true"
                    style={{
                      display: 'block',
                      padding: '14px 20px',
                      backgroundColor: colors.gray[200],
                      color: colors.gray[500],
                      textAlign: 'center',
                      fontWeight: '600',
                      borderRadius: '12px',
                      fontSize: '15px',
                      cursor: 'not-allowed',
                    }}
                  >
                    Under Maintenance
                  </div>
                ) : (
                  <a href={`${APP_URL}/signup`} style={{
                    display: 'block',
                    padding: '14px 20px',
                    backgroundColor: plan.ctaBg,
                    color: colors.white,
                    textAlign: 'center',
                    textDecoration: 'none',
                    fontWeight: '600',
                    borderRadius: '12px',
                    fontSize: '15px',
                  }}>
                    {plan.cta}
                  </a>
                )}
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', color: colors.gray[500], fontSize: '14px', marginTop: '32px' }}>
            No credit card required · Cancel anytime · AUD
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={{ padding: '80px 0', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '48px', color: colors.gray[900] }}>
            Frequently Asked Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, index) => (
              <div key={index} style={{
                backgroundColor: colors.gray[50],
                borderRadius: '12px',
                border: `1px solid ${colors.gray[200]}`,
                overflow: 'hidden'
              }}>
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ fontSize: '16px', fontWeight: '600', color: colors.gray[900] }}>
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    color={colors.gray[500]}
                    style={{ transform: openFaq === index ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}
                  />
                </button>
                {openFaq === index && (
                  <div style={{ padding: '0 24px 20px', color: colors.gray[600], lineHeight: '1.6' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p style={{ fontSize: '14px', color: '#6b7280', textAlign: 'center', marginTop: '16px' }}>
            Last updated: December 2026
          </p>
        </div>
      </section>

      {/* Free Guide Lead Magnet — compact */}
      <section id="free-guide" style={{
        padding: '36px 0',
        backgroundColor: colors.sand,
      }}>
        <div style={{
          maxWidth: '960px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '28px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <div style={{ flex: '1 1 320px', minWidth: '280px' }}>
            <div style={{
              display: 'inline-block',
              padding: '3px 12px',
              backgroundColor: colors.accent,
              color: colors.white,
              borderRadius: '100px',
              fontSize: '10px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px',
            }}>
              Free Download
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: colors.darkEarth,
              margin: '0 0 4px',
              lineHeight: '1.2',
            }}>
              Weight Compliance Made Simple
            </h3>
            <p style={{
              fontSize: '14px',
              color: colors.slate,
              margin: 0,
              lineHeight: '1.5',
            }}>
              GVM, ATM, GCM, towball weight — in plain English. Just your email.
            </p>
          </div>
          {guideStatus === 'success' ? (
            <a href="/guides/weight-compliance.html" target="_blank" rel="noopener noreferrer" style={{
              padding: '12px 22px',
              backgroundColor: colors.accent,
              color: colors.white,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '8px',
              fontSize: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap',
            }}>
              <Download size={16} /> Read Your Guide
            </a>
          ) : (
            <form onSubmit={handleGuideSubmit} style={{
              display: 'flex',
              gap: '8px',
              flex: '1 1 320px',
              minWidth: '280px',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
            }}>
              <input
                type="email"
                placeholder="Your email"
                value={guideEmail}
                onChange={(e) => setGuideEmail(e.target.value)}
                required
                style={{
                  flex: '1 1 180px',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.driftwood}`,
                  backgroundColor: colors.white,
                  color: colors.darkEarth,
                  fontSize: '14px',
                  outline: 'none',
                  minWidth: '160px',
                }}
              />
              <button
                type="submit"
                disabled={guideStatus === 'loading'}
                style={{
                  padding: '10px 18px',
                  backgroundColor: colors.accent,
                  color: colors.white,
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '14px',
                  cursor: guideStatus === 'loading' ? 'wait' : 'pointer',
                  whiteSpace: 'nowrap',
                  opacity: guideStatus === 'loading' ? 0.7 : 1,
                }}
              >
                {guideStatus === 'loading' ? 'Sending...' : 'Get Free Guide'}
              </button>
              {guideStatus === 'error' && (
                <p style={{ color: '#b91c1c', fontSize: '13px', margin: '4px 0 0', width: '100%' }}>{guideError}</p>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section style={{
        padding: '80px 0',
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', fontWeight: '700', color: colors.white, marginBottom: '16px' }}>
            See how your rig checks out
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.85)', marginBottom: '32px' }}>
            Add your vehicle and caravan and get your free Rig Report.
          </p>
          <a href={`${APP_URL}/signup`} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '16px 40px',
            backgroundColor: colors.white,
            color: colors.primary,
            textDecoration: 'none',
            fontWeight: '600',
            borderRadius: '12px',
            fontSize: '18px'
          }}>
            Get my free Rig Report
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Shop strip */}
      <section style={{ padding: '40px 0', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: '1 1 400px' }}>
            <h3 style={{ color: colors.darkEarth, fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>The KamperHub Shop</h3>
            <p style={{ color: colors.slate, fontSize: '15px', margin: 0, lineHeight: '1.5' }}>
              Caravan and camping gear, delivered Australia-wide. Add what you buy to your KamperHub gear, weight included.
            </p>
          </div>
          <a href="https://shop.kamperhub.com" style={{ padding: '12px 24px', backgroundColor: '#1f3a2c', color: colors.white, textDecoration: 'none', fontWeight: '700', borderRadius: '10px', fontSize: '15px', display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}>
            Visit the shop <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Podcast Strip */}
      <section style={{
        padding: '40px 0',
        backgroundColor: colors.darkEarth,
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          <div style={{ flex: '1 1 400px' }}>
            <div style={{
              display: 'inline-block',
              padding: '4px 14px',
              backgroundColor: colors.accent,
              color: colors.white,
              borderRadius: '100px',
              fontSize: '11px',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '10px',
            }}>
              Podcast
            </div>
            <h3 style={{ color: colors.white, fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>
              The KamperHub Podcast
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', margin: 0, lineHeight: '1.5' }}>
              App walkthroughs, towing safety tips, and real traveller stories. Plays in your browser — no Spotify account needed.
            </p>
          </div>
          <a href={`${APP_URL}/podcast`} style={{
            padding: '12px 24px',
            backgroundColor: colors.accent,
            color: colors.white,
            textDecoration: 'none',
            fontWeight: '700',
            borderRadius: '10px',
            fontSize: '15px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            whiteSpace: 'nowrap',
          }}>
            Listen Now
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <ArticleLinks set="home" />

      {/* Footer */}
      <footer style={{ padding: '48px 0', backgroundColor: colors.primary }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '48px', marginBottom: '48px' }}>
            {/* Brand */}
            <div style={{ maxWidth: '300px' }}>
              <Image
                src="/logo-hd.png"
                alt="KamperHub"
                width={160}
                height={53}
                style={{ marginBottom: '16px', borderRadius: '8px' }}
              />
              <p style={{ color: 'rgba(255,255,255,0.8)', lineHeight: '1.6', fontSize: '16px' }}>
                The all-in-one app for caravan travellers. Plan smarter, tow safer, travel further.
              </p>
            </div>

            {/* Links */}
            <div style={{ display: 'flex', gap: '64px', flexWrap: 'wrap' }}>
              <div>
                <h4 style={{ color: colors.white, fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Product</h4>
                <a href="#features" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Features</a>
                <a href="#pricing" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Pricing</a>
                <a href={`${APP_URL}/free-camping`} style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Free Camping</a>
                <a href="https://shop.kamperhub.com" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Shop</a>
              </div>
              <div>
                <h4 style={{ color: colors.white, fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Tools &amp; Guides</h4>
                <a href="/caravan-towing-weight-calculator" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Weight Calculator</a>
                <a href="/tow-simulator" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Tow Simulator</a>
                <a href="/caravan-trip-planner" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Trip Planner</a>
                <a href="/caravan-weight-distribution-guide" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Weight Distribution Guide</a>
                <a href="/caravan-overweight-fines-australia" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Overweight Fines</a>
                <a href="/resources" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Travel Resources</a>
                <a href="/community" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Community</a>
              </div>
              <div>
                <h4 style={{ color: colors.white, fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>For US RVers</h4>
                <a href="/us/towing-weight-calculator" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Towing Weight Calculator</a>
                <a href="/us/5th-wheel-towing-calculator" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>5th Wheel Calculator</a>
                <a href="/us/tow-simulator" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Tow Simulator</a>
                <a href="/us/rv-trip-planner" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>RV Trip Planner</a>
                <a href="/us/trailer-weight-distribution-guide" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Weight Distribution Guide</a>
                <a href="/us/overweight-trailer-fines" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Overweight Trailer Fines</a>
              </div>
              <div>
                <h4 style={{ color: colors.white, fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Legal</h4>
                <a href="/legal/privacy" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Privacy Policy</a>
                <a href="/legal/terms" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Terms of Service</a>
                <a href="/legal/refunds" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Refund Policy</a>
              </div>
              <div>
                <h4 style={{ color: colors.white, fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Contact</h4>
                <a href="/about" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Our Story</a>
                <a href={`${APP_URL}/contact`} style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Contact Us</a>
                <a href="mailto:info@kamperhub.com" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>info@kamperhub.com</a>
                <a href="https://www.facebook.com/profile.php?id=61577280351290" target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Facebook</a>
                <a href="https://www.instagram.com/kamperhub" target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Instagram</a>
              </div>
            </div>
          </div>
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: '24px',
            textAlign: 'center',
            color: 'rgba(255,255,255,0.7)',
            fontSize: '16px'
          }}>
            © {new Date().getFullYear()} KamperHub. All rights reserved.
          </div>
        </div>
      </footer>

      {/* CSS for responsive nav */}
      <style jsx global>{`
        @media (min-width: 960px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 959px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (max-width: 600px) { .kh-cta { width: 100%; } }
        .kh-hero, .kh-row, .kh-voices { display: grid; gap: 44px; align-items: center; }
        .kh-new { display: grid; gap: 14px; }
        @media (min-width: 860px) {
          .kh-hero { grid-template-columns: 1.25fr 1fr; gap: 56px; }
          .kh-row { grid-template-columns: 1.1fr 1fr; gap: 64px; }
          .kh-row-flip > div:first-child { order: 2; }
          .kh-voices { grid-template-columns: 300px 1fr; gap: 64px; }
          .kh-new { grid-template-columns: repeat(2, 1fr); gap: 18px; }
        }
        @media (min-width: 1100px) { .kh-new { grid-template-columns: repeat(3, 1fr); } }
        /* Phones: show the top of each app screen, not all of it, so the page stays short. */
        @media (max-width: 859px) {
          .kh-phone { max-height: 400px; max-width: 280px !important; }
          .kh-home > section { padding-top: 48px !important; padding-bottom: 48px !important; }
          .kh-home > section.kh-top { padding-top: 70px !important; padding-bottom: 0 !important; }
          .kh-hero { padding: 36px 24px 44px !important; gap: 32px; }
          .kh-row, .kh-voices { gap: 28px; }
          .kh-voices video { max-width: 230px !important; }
          /* Videos swipe sideways instead of stacking. */
          .kh-videos { display: flex !important; overflow-x: auto; scroll-snap-type: x mandatory; gap: 14px !important; padding-bottom: 10px; }
          .kh-videos > * { flex: 0 0 82%; scroll-snap-align: start; }
        }
      `}</style>
    </div>
  );
}
