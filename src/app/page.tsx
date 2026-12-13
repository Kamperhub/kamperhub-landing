'use client';

import { useState, useEffect } from 'react';
import ArticleLinks from '@/components/ArticleLinks';
import Image from 'next/image';
import {
  Map,
  Scale,
  Car,
  Fuel,
  CheckSquare,
  DollarSign,
  ChevronDown,
  Check,
  Menu,
  X,
  Droplets,
  Battery,
  Thermometer,
  Clock,
  Gauge,
  ArrowRight,
  Download,
  Tent,
  Refrigerator,
  MapPin,
  Timer,
  Package,
  AlertTriangle,
} from 'lucide-react';
import { explorerPriceLabel, explorerMonthlyEquivalentLabel } from '@/lib/explorerPrice';
import TutorialVideos from '@/components/TutorialVideos';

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

  const features = [
    {
      icon: Map,
      title: 'Smart Trip Planning',
      description: 'Plan routes with fuel stops, weather forecasts, and realistic travel times. Save trips and access them anywhere.',
      tone: colors.tone.sage
    },
    {
      icon: Car,
      title: 'Your Digital Garage',
      description: 'Store vehicle + caravan specs and your full gear inventory. Every item\'s weight flows straight into the tow simulator — no double entry.',
      tone: colors.tone.teal
    },
    {
      icon: Fuel,
      title: 'Fuel Gap Warnings',
      description: 'Outback leg with no fuel for 400km? KamperHub flags it before you leave, so you know whether you need a jerry can or a different route.',
      tone: colors.tone.clay
    },
    {
      icon: CheckSquare,
      title: 'Packing & Pre-Departure',
      description: '50+ packing templates, 60+ pre-departure checks across 12 categories. Tyres, coupling, lights, brakes — never miss a critical item.',
      tone: colors.tone.sage
    },
    {
      icon: DollarSign,
      title: 'Trip Budgets & Expenses',
      description: 'Set trip budgets by category with auto fuel estimates. Track expenses and see where your money goes.',
      tone: colors.tone.teal
    },
    {
      icon: Clock,
      title: 'Sync & Reminders',
      description: 'Pre-trip reminders by email and calendar sync for departure dates. Packing checklist emails to travellers 5 days out — never miss a critical window.',
      tone: colors.tone.clay
    },
    {
      icon: Tent,
      title: 'Free Camping Finder',
      description: 'Discover free and low-cost campsites across Australia. Filter by amenities like toilets, water, pet-friendly, and powered sites.',
      tone: colors.tone.sage
    },
    {
      icon: Droplets,
      title: 'Find Utilities Anywhere',
      description: 'Locate water fill points, dump stations, LPG refills, public toilets, and laundry facilities near you or along your route.',
      tone: colors.tone.teal
    },
  ];

  const calculators = [
    { name: 'Towing Safety', icon: Scale },
    { name: 'Towing Capacity', icon: Car },
    { name: 'Fuel Cost', icon: Fuel },
    { name: 'Tyre Pressure', icon: Gauge },
    { name: 'Water Tank', icon: Droplets },
    { name: 'Power System Planner', icon: Battery },
    { name: 'Gas/LPG Usage', icon: Thermometer },
    { name: 'Fridge Runtime', icon: Refrigerator },
    { name: 'Trip Cost', icon: DollarSign },
    { name: 'Travel Time', icon: Clock },
    { name: 'Fuel Stops', icon: MapPin },
  ];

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
        'Weight safety check on your rig',
        'Trip planning (1 active trip)',
        'Free camping finder',
        'Explore & POI search',
        'Blog & guides',
        'Basic garage (1 vehicle + 1 caravan)',
        '6 calculator tools',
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
        'Unlimited trip planning',
        'Route planner with Trip Advisor',
        'Packing lists & 50+ templates',
        'Tow Simulator (own rig, axle slider)',
        'Travel statistics',
        'Traveller profiles (up to 2)',
        'All 11 calculator tools',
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
      badge: 'Most Popular',
      features: [
        'Everything in Explorer, plus:',
        'Tow Simulator — full edit (cargo zones, scenarios, WDH)',
        'Weight Compliance Report (PDF + Verification Record)',
        'Pre-departure checklists',
        'Expense tracking & budgets',
        'Household members (up to 5)',
        'Unlimited vehicles & caravans',
        'Full inventory management',
      ],
      cta: 'Get Pro — $49/yr',
      ctaBg: '#7c3aed',
      maintenance: false,
    },
  ];

  const faqs = [
    {
      q: 'Is there a free plan?',
      a: `Yes! KamperHub has a free plan that includes the weight safety check on your own rig, trip planning (1 active trip), free camping finder, basic garage and 6 calculator tools. Upgrade to Explorer (${explorerYear}) for unlimited trip planning, packing lists, the Tow Simulator on your own rig, and all 11 calculators — or Pro ($49/year) for the full Tow Simulator (cargo zones, scenarios, WDH), the Weight Compliance Report PDF, household sharing, expense tracking and full inventory management.`
    },
    {
      q: 'Do I need a credit card to sign up?',
      a: 'No! Sign up for free without entering any payment details. We\'ll only ask for payment if you choose to upgrade.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes, you can cancel your subscription at any time from your account settings. Your access will continue until the end of your billing period.'
    },
    {
      q: 'How does trip sharing work?',
      a: 'With the Pro plan ($49/year), you can invite up to 5 household members. They get full app access. Trip owners can share individual trips — shared trips appear in each member\'s trip list.'
    },
    {
      q: 'What\'s the difference between Explorer and Pro?',
      a: `Explorer (${explorerYear}) gives you unlimited trips, packing lists, all calculators, travel stats, and the Tow Simulator on your own rig (axle-position slider, view-only on cargo). Pro ($49/year) unlocks the full Tow Simulator — interactive cargo zones, what-if scenarios, the WDH toggle — plus the Weight Compliance Report PDF and Verification Record, expense tracking and budgets, household sharing (up to 5 members), unlimited vehicles and caravans, and full inventory management. The free weight safety check on your own rig is included on every plan, including Free.`
    },
    {
      q: 'What vehicles and caravans are supported?',
      a: 'Our database includes 150+ popular Australian tow vehicles and 160+ caravans with full specifications including weights, towing capacity, and tank sizes. You can also manually enter your own specs if your rig isn\'t listed.'
    },
    {
      q: 'What\'s included in the pre-departure checklist?',
      a: 'Pre-departure checklists are included in the Pro plan. We\'ve compiled 60+ industry-standard checks across 12 categories: tyres, coupling & hitch, lights, brakes, gas, water, interior security, external security, vehicle checks, safety equipment, documents, and personal items.'
    },
    {
      q: 'How does the Utilities finder work?',
      a: 'The Utilities page helps you find essential services like potable water fill points, dump stations, LPG refills, public toilets, and laundromats. Search by town or use your current location. Data comes from OpenStreetMap - a free, community-maintained database updated by volunteers worldwide.'
    },
    {
      q: 'How does the Free Camping finder work?',
      a: 'Our Free Camping page helps you discover free and low-cost campsites across Australia. Filter by amenities like toilets, water, pet-friendly, powered sites, and caravan-suitable. We use community-sourced data from OpenStreetMap, so you\'re seeing real places that fellow travellers have mapped. You can even add campsites directly to your trip plans.'
    },
    {
      q: 'Is my data secure?',
      a: 'Absolutely. We use industry-standard encryption and secure authentication. Your data is stored safely and never shared with third parties.'
    },
    {
      q: 'Is there a mobile app?',
      a: 'KamperHub is a progressive web app (PWA) that works beautifully on any device. Add it to your home screen for an app-like experience.'
    },
    {
      q: 'How do I get support?',
      a: 'Email us at info@kamperhub.com and we\'ll get back to you within 24-48 hours. We\'re real people who love caravanning too!'
    }
  ];

  const APP_URL = 'https://app.kamperhub.com';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.white }}>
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
        backgroundColor: colors.primary,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '16px 24px',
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
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
            <a href="#features" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Features</a>
            <a href={`${APP_URL}/find-my-plan`} style={{
              color: colors.primary,
              backgroundColor: colors.white,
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
            <a href="#pricing" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Pricing</a>
            <a href={`${APP_URL}/blog`} style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Blog</a>
            <a href={`${APP_URL}/shop`} style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Shop</a>
            <a href={`${APP_URL}/library`} style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: '500', fontSize: '15px' }}>Bookshelf</a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '8px' }}>
              <a href={`${APP_URL}/login`} style={{
                padding: '8px 18px',
                color: colors.white,
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '15px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.35)',
              }}>
                Log In
              </a>
              <a href={`${APP_URL}/signup`} style={{
                padding: '8px 18px',
                backgroundColor: colors.white,
                color: colors.primary,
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
              style={{ padding: '8px', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: colors.white }}
            >
              {mobileMenuOpen ? <X size={24} color={colors.white} /> : <Menu size={24} color={colors.white} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.2)', backgroundColor: colors.primary }}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', padding: '12px 0', color: colors.white, textDecoration: 'none' }}>Features</a>
            <a href={`${APP_URL}/find-my-plan`} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              margin: '8px 0',
              padding: '8px 16px',
              color: colors.primary,
              backgroundColor: colors.white,
              textDecoration: 'none',
              fontWeight: '700',
              borderRadius: '100px',
              fontSize: '14px',
            }}>
              <Timer size={16} /> 30-Sec Quiz
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} style={{ display: 'block', padding: '12px 0', color: colors.white, textDecoration: 'none' }}>Pricing</a>
            <a href={`${APP_URL}/blog`} style={{ display: 'block', padding: '12px 0', color: colors.white, textDecoration: 'none' }}>Blog</a>
            <a href={`${APP_URL}/shop`} style={{ display: 'block', padding: '12px 0', color: colors.white, textDecoration: 'none' }}>Shop</a>
            <a href={`${APP_URL}/library`} style={{ display: 'block', padding: '12px 0', color: colors.white, textDecoration: 'none' }}>Bookshelf</a>
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <a href={`${APP_URL}/login`} style={{
                flex: 1,
                padding: '12px',
                textAlign: 'center' as const,
                color: colors.white,
                textDecoration: 'none',
                fontWeight: '600',
                border: '1px solid rgba(255,255,255,0.35)',
                borderRadius: '8px',
              }}>Log In</a>
              <a href={`${APP_URL}/signup`} style={{
                flex: 1,
                padding: '12px',
                textAlign: 'center' as const,
                backgroundColor: colors.white,
                color: colors.primary,
                textDecoration: 'none',
                fontWeight: '700',
                borderRadius: '8px',
              }}>Sign Up</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section style={{
        paddingTop: '120px',
        paddingBottom: '80px',
        background: `linear-gradient(180deg, ${colors.cream} 0%, ${colors.white} 100%)`
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 56px)',
            fontWeight: '800',
            color: colors.gray[900],
            marginBottom: '24px',
            lineHeight: '1.1'
          }}>
            Plan Your Trip.<br />
            <span style={{ color: colors.primary }}>Hit the Road with Confidence.</span>
          </h1>
          <p style={{
            fontSize: '18px',
            color: colors.gray[600],
            maxWidth: '600px',
            margin: '0 auto 40px',
            lineHeight: '1.6'
          }}>
            Check whether your rig is within its weight limits — free, on your own vehicle and caravan. Then plan trips, run scenarios, and travel with confidence.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href={`${APP_URL}/find-my-plan`} style={{
                padding: '16px 32px',
                backgroundColor: colors.accent,
                color: colors.white,
                textDecoration: 'none',
                fontWeight: '700',
                borderRadius: '12px',
                fontSize: '18px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 6px 20px rgba(201, 123, 93, 0.35)',
                position: 'relative',
              }}>
                <Timer size={22} />
                Take the 30-Second Quiz
                <ArrowRight size={20} />
              </a>
              <a href={`${APP_URL}/signup?redirect=/weights`} style={{
                padding: '16px 32px',
                backgroundColor: colors.primary,
                color: colors.white,
                textDecoration: 'none',
                fontWeight: '600',
                borderRadius: '12px',
                fontSize: '18px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(56, 102, 65, 0.3)',
              }}>
                Check My Weights Free
                <ArrowRight size={20} />
              </a>
            </div>
            <p style={{
              color: colors.gray[500],
              fontSize: '14px',
              margin: '0',
              maxWidth: '520px',
              textAlign: 'center',
              lineHeight: '1.5',
            }}>
              KamperHub is a wizard-style app — we walk you through each decision. Start with a quick quiz to see the plan that fits your setup.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', color: colors.gray[500], fontSize: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={16} color={colors.primary} /> No credit card required
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={16} color={colors.primary} /> Cancel anytime
              </span>
            </div>
          </div>

          {/* Social Proof */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '24px',
            marginTop: '40px',
            padding: '20px 0',
            borderTop: `1px solid ${colors.sand}`,
            borderBottom: `1px solid ${colors.sand}`,
          }}>
            {[
              { value: '150+', label: 'Tow Vehicles' },
              { value: '160+', label: 'Caravans' },
              { value: 'LIVE', label: 'Fuel Pricing' },
              { value: '60+', label: 'Safety Checks' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center', minWidth: '100px' }}>
                <div style={{ fontSize: '24px', fontWeight: '800', color: colors.primary }}>{stat.value}</div>
                <div style={{ fontSize: '13px', color: colors.gray[500] }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Hero Video */}
          <div style={{
            marginTop: '48px',
            maxWidth: '500px',
            margin: '48px auto 0',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
            border: '1px solid rgba(0,0,0,0.08)'
          }}>
            <video
              controls
              playsInline
              poster="/videos/video-thumbnail.png"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            >
              <source src="/videos/KamperHub_Landing_Page_Video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Proof Strip — what the hero promises, linked to real pages */}
      <section style={{
        padding: '48px 0 64px',
        backgroundColor: colors.white,
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <p style={{
            textAlign: 'center',
            fontSize: '13px',
            fontWeight: '700',
            color: colors.gray[500],
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            margin: '0 0 32px',
          }}>
            What makes KamperHub different
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
          }}>
            {[
              {
                icon: Scale,
                tone: colors.tone.sage,
                title: 'Free Weight Safety Check',
                caption: 'Check whether your rig is within its weight limits — free, on your own vehicle and caravan. Gauges, axle loads, tyre pressures, and the why behind every number.',
                linkText: 'Try the weight calculator',
                href: '/caravan-towing-weight-calculator',
              },
              {
                icon: Gauge,
                tone: colors.tone.clay,
                title: 'Tow Simulator (Pro)',
                caption: "Need to find a setup that passes? Move cargo between zones, set fuel and water levels, run what-if scenarios. Free preview on a sample rig.",
                linkText: 'See the simulator',
                href: '/tow-simulator',
              },
              {
                icon: Fuel,
                tone: colors.tone.teal,
                title: 'Real-Time Fuel Prices',
                caption: 'Plan fuel stops with live pump prices along your route. Your budget matches what you\'ll actually pay — not yesterday\'s guess.',
                linkText: 'See the trip planner',
                href: '/caravan-trip-planner',
              },
            ].map((tile, i) => (
              <a key={i} href={tile.href} style={{
                display: 'block',
                backgroundColor: colors.white,
                borderRadius: '16px',
                border: `1px solid ${colors.sand}`,
                overflow: 'hidden',
                textDecoration: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}>
                <div style={{
                  aspectRatio: '16 / 9',
                  backgroundColor: tile.tone.tint,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: `1px solid ${colors.sand}`,
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '20px',
                    backgroundColor: colors.white,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                  }}>
                    <tile.icon size={40} color={tile.tone.icon} />
                  </div>
                </div>
                <div style={{ padding: '20px 24px 22px' }}>
                  <h3 style={{
                    fontSize: '17px',
                    fontWeight: '700',
                    color: colors.gray[900],
                    margin: '0 0 8px',
                  }}>
                    {tile.title}
                  </h3>
                  <p style={{
                    fontSize: '14px',
                    color: colors.gray[500],
                    lineHeight: '1.55',
                    margin: '0 0 14px',
                  }}>
                    {tile.caption}
                  </p>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: '700',
                    color: tile.tone.ink,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}>
                    {tile.linkText}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tutorial videos — click-to-play, nothing loads from YouTube until play */}
      <TutorialVideos />

      {/* Features Section */}
      <section id="features" style={{ padding: '80px 0', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: colors.gray[900] }}>
            Everything You Need for Stress-Free Caravan Travel
          </h2>
          <p style={{ textAlign: 'center', color: colors.gray[500], marginBottom: '48px', fontSize: '18px' }}>
            All the tools you need in one place
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {features.map((feature, index) => (
              <div key={index} style={{
                backgroundColor: colors.white,
                borderRadius: '16px',
                padding: '28px',
                border: `1px solid ${colors.sand}`,
                boxShadow: '0 1px 3px rgba(61,50,41,0.05)',
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: feature.tone.tint,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}>
                  <feature.icon size={24} color={feature.tone.icon} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: colors.gray[900] }}>
                  {feature.title}
                </h3>
                <p style={{ color: colors.gray[600], lineHeight: '1.6', fontSize: '15px', margin: 0 }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Tools */}
      <section style={{ padding: '80px 0', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: colors.gray[900] }}>
            Powerful Tools at Your Fingertips
          </h2>
          <p style={{ textAlign: 'center', color: colors.gray[500], marginBottom: '48px', fontSize: '18px' }}>
            11 purpose-built calculators for caravan travellers
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            {calculators.map((calc, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                backgroundColor: colors.cream,
                border: `1px solid ${colors.sand}`,
                borderRadius: '100px',
                fontSize: '14px',
                fontWeight: '500',
                color: colors.gray[700]
              }}>
                <calc.icon size={18} color={colors.tone.sage.icon} />
                {calc.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Guides Section */}
      <section style={{ padding: '80px 0', backgroundColor: colors.cream }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: colors.gray[900] }}>
            Free Tools &amp; Guides
          </h2>
          <p style={{ textAlign: 'center', color: colors.gray[500], marginBottom: '48px', fontSize: '18px' }}>
            Expert resources to help you tow safely and travel with confidence.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Weight Calculator', description: 'Check your GVM, ATM, GCM, towing capacity and towball weight against manufacturer limits — free.', href: '/caravan-towing-weight-calculator', icon: Scale, tone: colors.tone.sage },
              { title: 'Tow Simulator (Pro)', description: 'Move cargo between zones, set fuel and water levels, slide the axle and run scenarios until your rig passes. Free preview on a sample rig; full edit unlocks with Pro.', href: '/tow-simulator', icon: Gauge, tone: colors.tone.clay },
              { title: 'Trip Planner', description: 'Plan routes with fuel stops, weather forecasts, free camping, packing lists and budgets.', href: '/caravan-trip-planner', icon: Map, tone: colors.tone.teal },
              { title: 'Weight Distribution Guide', description: 'Learn where to place heavy, medium and light items in your caravan for safe, stable towing.', href: '/caravan-weight-distribution-guide', icon: Package, tone: colors.tone.sage },
              { title: 'Overweight Fines by State', description: 'State-by-state penalties, roadside inspection process, and the insurance risk most people don\'t know about.', href: '/caravan-overweight-fines-australia', icon: AlertTriangle, tone: colors.tone.clay },
              { title: 'Power System Planner', description: 'Calculate your daily power usage, size solar panels and batteries, and design a complete off-grid electrical system for your caravan.', href: 'https://app.kamperhub.com/tools/solar', icon: Battery, tone: colors.tone.teal },
            ].map((tool, i) => (
              <a key={i} href={tool.href} style={{
                display: 'block', padding: '24px', backgroundColor: colors.white, borderRadius: '12px',
                textDecoration: 'none', transition: 'box-shadow 0.2s',
                border: `1px solid ${colors.sand}`,
                boxShadow: '0 1px 3px rgba(61,50,41,0.05)',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px', marginBottom: '14px',
                  backgroundColor: tool.tone.tint, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <tool.icon size={22} color={tool.tone.icon} />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: colors.gray[900], marginBottom: '8px' }}>{tool.title}</h3>
                <p style={{ fontSize: '15px', color: colors.gray[500], lineHeight: '1.6', margin: 0 }}>{tool.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '80px 0', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: colors.gray[900] }}>
            Simple, Transparent Pricing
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
                Answer 6 quick questions — we'll match you to the right plan.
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
              Take the 30-Sec Quiz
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
                      alignItems: 'center',
                      gap: '10px',
                      padding: '6px 0',
                      fontSize: '14px',
                    }}>
                      {fi === 0 && feature.startsWith('Everything') ? (
                        <span style={{ color: plan.color, fontWeight: '600', fontSize: '13px' }}>{feature}</span>
                      ) : (
                        <>
                          <Check size={16} color={plan.color} style={{ flexShrink: 0 }} />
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
            Last updated: March 2026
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
            Ready to Plan Your Next Adventure?
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.85)', marginBottom: '32px' }}>
            Sign up free — no credit card required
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
            Get Started Free
            <ArrowRight size={20} />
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
              New Podcast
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
                <a href={`${APP_URL}/shop`} style={{ display: 'block', color: 'rgba(255,255,255,0.8)', textDecoration: 'none', marginBottom: '12px', fontSize: '16px' }}>Shop</a>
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
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </div>
  );
}
