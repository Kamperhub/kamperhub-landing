'use client';

import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, Timer } from 'lucide-react';

const APP_URL = 'https://app.kamperhub.com';

const NAV = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Guides', href: `${APP_URL}/blog` },
  { label: 'Shop', href: 'https://shop.kamperhub.com' },
];

/**
 * Campsite photo header. Full height at the top of the page, then shrinks to one
 * slim row once the visitor scrolls so it doesn't cover the content.
 * Photos: /public/app/header-camp-{wide,phone}.webp, cropped from the shop's banner.
 */
export default function HomeHeader() {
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
              {NAV.map((n) => <a key={n.label} href={n.href}>{n.label}</a>)}
              <a href={`${APP_URL}/login`} className="kh-head-login">Log in</a>
              <a href={`${APP_URL}/signup`} className="kh-head-cta">Start free <ArrowRight size={17} aria-hidden="true" /></a>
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
            {NAV.map((n) => <a key={n.label} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
            <a href={`${APP_URL}/library`}>Bookshelf</a>
            <a href={`${APP_URL}/find-my-plan`}><Timer size={17} aria-hidden="true" /> 30-second plan quiz</a>
            <div className="kh-head-menu-cta">
              <a href={`${APP_URL}/login`}>Log in</a>
              <a href={`${APP_URL}/signup`} className="kh-head-cta">Start free</a>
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

      <style jsx global>{`
        .kh-head { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; background: #1f3a2c; }
        .kh-head a { text-decoration: none; }
        .kh-head-photo {
          border-top: 5px solid #e27e2d;
          background: linear-gradient(90deg, rgba(16,39,29,.82), rgba(16,39,29,.48) 58%, rgba(16,39,29,.62)),
            #10271d url('/app/header-camp-phone.webp') center bottom / cover no-repeat;
        }
        .kh-head-row {
          max-width: 1120px; margin: 0 auto; padding: 0 24px; height: 145px;
          display: flex; align-items: center; justify-content: space-between; transition: height .2s ease;
        }
        .kh-head-brand { display: flex; flex-direction: column; gap: 5px; }
        .kh-head-name { color: #fffaf2; font-size: 27px; font-weight: 800; letter-spacing: -.6px; line-height: 1.1; }
        .kh-head-tag { color: #f0ab68; font-size: 10px; font-weight: 700; letter-spacing: 1.7px; text-transform: uppercase; }
        .kh-head-links { display: none; align-items: center; gap: 30px; }
        .kh-head-links a { color: #fffaf2; font-size: 15px; font-weight: 600; text-shadow: 0 1px 4px rgba(0,0,0,.65); }
        .kh-head-links .kh-head-login { margin-left: 20px; }
        .kh-head .kh-head-cta {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 15px 34px;
          background: #b5644a; color: #fff; font-weight: 700; border-radius: 12px; text-shadow: none;
        }
        .kh-head a:focus-visible, .kh-head-btn:focus-visible { outline: 3px solid #f0ab68; outline-offset: 3px; }
        .kh-head-btn {
          display: flex; align-items: center; justify-content: center; width: 60px; height: 52px; cursor: pointer;
          color: #fffaf2; background: rgba(16,39,29,.45); border: 1px solid rgba(255,255,255,.6); border-radius: 12px;
        }
        .kh-head-menu { max-height: calc(100vh - 150px); overflow-y: auto; padding: 8px 24px 20px; background: #fdfbf7; }
        .kh-head-menu > a { display: flex; align-items: center; gap: 8px; padding: 13px 0; color: #3d3229; font-size: 16px; font-weight: 500; border-bottom: 1px solid #e8dcc4; }
        .kh-head-menu-cta { display: flex; gap: 10px; margin-top: 16px; }
        .kh-head-menu-cta a { flex: 1; padding: 13px !important; text-align: center; color: #3d3229; font-weight: 600; border: 1px solid #a68b6a; border-radius: 12px; }
        .kh-head-menu-cta .kh-head-cta { border-color: #b5644a; }
        .kh-head-strip { background: #1f3a2c; color: #fff; overflow: hidden; }
        .kh-head-strip p { max-width: 1120px; margin: 0 auto; padding: 0 24px; line-height: 34px; font-size: 13px; font-weight: 700; }
        .kh-head-wide { display: none; }
        .kh-head-space { height: 184px; background: #1f3a2c; }
        .kh-head-slim { box-shadow: 0 2px 14px rgba(0,0,0,.28); }
        .kh-head-slim .kh-head-row { height: 64px; }
        .kh-head-slim .kh-head-strip, .kh-head-slim .kh-head-tag { display: none; }
        .kh-head-slim .kh-head-btn { width: 52px; height: 44px; }
        .kh-head-slim .kh-head-cta { padding: 10px 24px; }
        @media (min-width: 960px) {
          .kh-head-photo { background-image: linear-gradient(90deg, rgba(16,39,29,.82), rgba(16,39,29,.48) 58%, rgba(16,39,29,.62)), url('/app/header-camp-wide.webp'); }
          .kh-head-row { height: 137px; }
          .kh-head-name { font-size: 32px; }
          .kh-head-tag { font-size: 11px; letter-spacing: 2.1px; }
          .kh-head-slim .kh-head-name { font-size: 26px; }
          .kh-head-links { display: flex; }
          .kh-head-btn, .kh-head-menu { display: none; }
          .kh-head-wide { display: inline; }
          .kh-head-phone { display: none; }
          .kh-head-space { height: 176px; }
        }
        .kh-home > section[id] { scroll-margin-top: 48px; }
        @media (min-width: 860px) { .kh-home > section[id] { scroll-margin-top: 20px; } }
        @media (prefers-reduced-motion: reduce) { .kh-head-row { transition: none; } }
      `}</style>
    </>
  );
}
