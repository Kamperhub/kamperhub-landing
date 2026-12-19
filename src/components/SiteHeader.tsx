'use client';

import { useEffect, useState } from 'react';
import './SiteHeader.css';
import { Menu, X, ArrowRight, Timer } from 'lucide-react';

const APP_URL = 'https://app.kamperhub.com';

const BLOG = { label: 'Guides', href: `${APP_URL}/blog` };
const SHOP = { label: 'Shop', href: 'https://shop.kamperhub.com' };
const FEATURES = { label: 'Features', href: '/#features' };
const PRICING = { label: 'Pricing', href: '/#pricing' };

type NavLink = { label: string; href: string };

/**
 * Links per kind of page. `bar` shows on wide screens; the phone menu shows both.
 * The US set has no Shop link: the shop delivers in Australia only.
 */
const LINKS: Record<'main' | 'guide' | 'us', { bar: NavLink[]; more: NavLink[] }> = {
  main: { bar: [FEATURES, PRICING, BLOG, SHOP], more: [] },
  guide: {
    bar: [
      { label: 'Weight calculator', href: '/caravan-towing-weight-calculator' },
      { label: 'Tow Simulator', href: '/tow-simulator' },
      { label: 'Trip planner', href: '/caravan-trip-planner' },
      BLOG,
    ],
    more: [FEATURES, PRICING, SHOP],
  },
  us: {
    bar: [
      { label: 'Weight calculator', href: '/us/towing-weight-calculator' },
      { label: 'Tow Simulator', href: '/us/tow-simulator' },
      { label: 'Trip planner', href: '/us/rv-trip-planner' },
      BLOG,
    ],
    more: [FEATURES, PRICING],
  },
};

/**
 * Campsite photo header. Full height at the top of the page, then shrinks to one
 * slim row once the visitor scrolls so it doesn't cover the content.
 * Photos: /public/app/header-camp-{wide,phone}.webp, cropped from the shop's banner.
 */
export default function SiteHeader({ links = 'main', signupHref = `${APP_URL}/signup` }: {
  links?: keyof typeof LINKS;
  /** Where Start free goes, for pages that send people to a particular tool. */
  signupHref?: string;
}) {
  const { bar, more } = LINKS[links];
  const [open, setOpen] = useState(false);
  const [slim, setSlim] = useState(false);

  useEffect(() => {
    const onScroll = () => setSlim(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`kh-head${slim ? ' kh-head-slim' : ''}`}>
        <div className="kh-head-photo">
          <div className="kh-head-row">
            <a href="/" className="kh-head-brand" aria-label="KamperHub home">
              <span className="kh-head-name">KamperHub</span>
              <span className="kh-head-tag">Travel with confidence</span>
            </a>

            <nav className="kh-head-links" aria-label="Main">
              {bar.map((n) => <a key={n.label} href={n.href}>{n.label}</a>)}
              <a href={`${APP_URL}/login`} className="kh-head-login">Log in</a>
              <a href={signupHref} className="kh-head-cta">Start free <ArrowRight size={17} aria-hidden="true" /></a>
            </nav>

            <button
              type="button"
              className="kh-head-btn"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="kh-head-menu"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="kh-head-menu" className="kh-head-menu" aria-label="Menu">
            {[...bar, ...more].map((n) => <a key={n.label} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
            <a href={`${APP_URL}/library`}>Bookshelf</a>
            <a href={`${APP_URL}/find-my-plan`}><Timer size={17} aria-hidden="true" /> 30-second plan quiz</a>
            <div className="kh-head-menu-cta">
              <a href={`${APP_URL}/login`}>Log in</a>
              <a href={signupHref} className="kh-head-cta">Start free</a>
            </div>
          </nav>
        )}

        <div className="kh-head-strip">
          <p>
            <span className="kh-head-wide">Know your rig. Plan the trip. Enjoy the road.</span>
            <span className="kh-head-phone">Free plan · no credit card needed</span>
          </p>
        </div>
      </header>
      {/* Holds the header's full height, because the header itself is fixed. */}
      <div className="kh-head-space" aria-hidden="true" />
    </>
  );
}
