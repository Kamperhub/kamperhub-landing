import Image from 'next/image';
import {
  ArrowRight, Check, WifiOff, Mail, UtensilsCrossed, Tent, Navigation, Siren,
  Map as Route, BookOpen, Timer,
} from 'lucide-react';

const APP_URL = 'https://app.kamperhub.com';

export const forest = '#1f3a2c';
const c = {
  forestSoft: '#2b4d3b',
  sage: '#6b8e6b',
  sageInk: '#4f6f4f',
  sageTint: '#eef3ee',
  teal: '#2f6f6f',
  tealTint: '#eaf4f4',
  clay: '#b5644a',
  clayTint: '#fbf1ec',
  cream: '#fdfbf7',
  sand: '#e8dcc4',
  ink: '#1a1512',
  text: '#4a5560',
  white: '#ffffff',
};

/** A real app screen inside a plain phone outline. Files live in /public/app. */
function Phone({ src, alt, height, priority = false }: { src: string; alt: string; height: number; priority?: boolean }) {
  return (
    <div className="kh-phone" style={{
      border: '8px solid #14241b', borderRadius: '34px', overflow: 'hidden',
      backgroundColor: c.white, boxShadow: '0 24px 60px rgba(20,36,27,0.28)',
      width: '100%', maxWidth: '310px', margin: '0 auto',
    }}>
      <Image src={src} alt={alt} width={640} height={height} priority={priority} unoptimized
        style={{ display: 'block', width: '100%', height: 'auto' }} />
    </div>
  );
}

export function HomeHero() {
  const stats = [
    { value: '170+', label: 'tow vehicle models' },
    { value: '440+', label: 'caravan models' },
    { value: '5,900+', label: 'campsites & rest areas' },
  ];
  return (
    <section className="kh-top" style={{ paddingTop: '78px', background: `linear-gradient(160deg, ${forest} 0%, ${c.forestSoft} 100%)`, color: c.white }}>
      <div className="kh-hero" style={{ maxWidth: '1120px', margin: '0 auto', padding: '56px 24px 64px' }}>
        <div>
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#cfe0cf', marginBottom: '14px' }}>
            Built in Australia for caravanners
          </p>
          <h1 style={{ fontSize: 'clamp(34px, 5.2vw, 54px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '18px' }}>
            Know your rig is within its limits. Then enjoy the trip.
          </h1>
          <p style={{ fontSize: '18px', lineHeight: 1.6, color: 'rgba(255,255,255,0.88)', marginBottom: '28px', maxWidth: '520px' }}>
            Add your vehicle and caravan and get a free Rig Report. Then plan the route, pack the van and keep the family posted, all in one app.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
            <a className="kh-cta" href={`${APP_URL}/signup`} style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '16px 26px',
              backgroundColor: c.clay, color: c.white, textDecoration: 'none', fontWeight: 700, fontSize: '17px', borderRadius: '12px',
            }}>
              Get my free Rig Report <ArrowRight size={20} />
            </a>
            <a className="kh-cta" href={`${APP_URL}/find-my-plan`} style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '15px 24px',
              color: c.white, textDecoration: 'none', fontWeight: 600, fontSize: '17px', borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.45)',
            }}>
              <Timer size={20} /> 30-second plan quiz
            </a>
          </div>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Check size={16} /> Free plan, no credit card needed
          </p>
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', justifyContent: 'start', gap: '16px clamp(14px, 4vw, 36px)', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
            {stats.map((s) => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column-reverse', justifyContent: 'flex-end' }}>
                <dt style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)' }}>{s.label}</dt>
                <dd style={{ fontSize: '24px', fontWeight: 800 }}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Phone src="/app/rig-report.webp" height={1258} priority
            alt="KamperHub Rig Report for a LandCruiser 300 and Jayco Journey: seven weight checks, all within limits" />
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', textAlign: 'center', margin: '14px auto 0', maxWidth: '330px', lineHeight: 1.5 }}>
            An example report. Free shows a result for every check; Pro adds the kilograms.
          </p>
        </div>
      </div>
    </section>
  );
}

function ShowcaseRow({ icon: Icon, title, body, points, link, image, flip }: {
  icon: typeof Route; title: string; body: string; points: string[];
  link: { label: string; href: string }; image: { src: string; alt: string; height: number; note?: string }; flip?: boolean;
}) {
  return (
    <div className={`kh-row${flip ? ' kh-row-flip' : ''}`}>
      <div>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: c.sageTint, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
          <Icon size={24} color={c.sageInk} />
        </div>
        <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 34px)', fontWeight: 700, lineHeight: 1.2, color: c.ink, marginBottom: '14px' }}>{title}</h2>
        <p style={{ fontSize: '17px', lineHeight: 1.6, color: c.text, marginBottom: '18px' }}>{body}</p>
        <ul style={{ listStyle: 'none', display: 'grid', gap: '10px', marginBottom: '22px' }}>
          {points.map((p) => (
            <li key={p} style={{ display: 'flex', gap: '10px', fontSize: '16px', lineHeight: 1.5, color: c.text }}>
              <Check size={18} color={c.sageInk} style={{ flexShrink: 0, marginTop: '3px' }} /> {p}
            </li>
          ))}
        </ul>
        <a href={link.href} style={{ color: c.teal, fontWeight: 700, fontSize: '16px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 0' }}>
          {link.label} <ArrowRight size={17} />
        </a>
      </div>
      <div>
        <Phone src={image.src} alt={image.alt} height={image.height} />
        {image.note && <p style={{ fontSize: '13px', color: c.text, textAlign: 'center', marginTop: '12px' }}>{image.note}</p>}
      </div>
    </div>
  );
}

export function HomeShowcase() {
  return (
    <section id="features" style={{ padding: '72px 0', backgroundColor: c.white, scrollMarginTop: '70px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', display: 'grid', gap: '72px' }}>
        <ShowcaseRow
          icon={Route}
          title="A route planned around your van, not a hatchback"
          body="Build the trip stop by stop. KamperHub uses your own fuel tank and towing consumption to check every leg, and tells you when a day behind the wheel is getting too long."
          points={[
            'Fuel stops, with live pump prices in QLD, NSW and WA',
            'Overnight stops and fatigue checks for each driving day',
            'Opens in Google Maps a day at a time, or Waze a stop at a time',
          ]}
          link={{ label: 'See the trip planner', href: '/caravan-trip-planner' }}
          image={{ src: '/app/trip-dashboard.webp', height: 1142, alt: 'KamperHub trip dashboard for a Sydney to Melbourne loop, showing the Trip Advisor fuel and fatigue checks and a Start Navigation button' }}
        />
        <ShowcaseRow
          flip
          icon={BookOpen}
          title="Let the family follow along"
          body="Post a note and a few photos from camp. Family open one private link to see where you've been, and can choose a morning email when there's something new."
          points={[
            'Free on every plan, and followers need no account',
            'Your start and finish, usually home, are never shown',
            'Write with no signal. Posts send when you are back in range',
          ]}
          link={{ label: 'Start your trip journal', href: `${APP_URL}/signup` }}
          image={{ src: '/app/journal.webp', height: 996, alt: 'KamperHub trip journal with example posts from Lakes Entrance, Eden and Batemans Bay', note: 'Example posts' }}
        />
      </div>
    </section>
  );
}

export function HomeWhatsNew() {
  const items = [
    { icon: WifiOff, title: 'Trips saved for no signal', text: 'Trips on the road or starting within 30 days are kept on your phone, with your stops, bookings and notes.', plan: 'Every plan', tint: c.sageTint, ink: c.sageInk },
    { icon: Tent, title: '4,000 government rest areas', text: 'Now on the Free Camping map. Filter by toilets, water or caravan access where the source lists it.', plan: 'Every plan', tint: c.clayTint, ink: c.clay },
    { icon: Siren, title: 'Emergency warnings in one place', text: 'Tap to call 000 or the SES, and go straight to the official fire, flood and storm sites for each state.', plan: 'Every plan', tint: c.tealTint, ink: c.teal },
    { icon: Mail, title: 'A day-by-day itinerary by email', text: 'Leave times, stops, lunch, fuel and where you sleep, sent to everyone travelling with you.', plan: 'Explorer and Pro', tint: c.sageTint, ink: c.sageInk },
    { icon: UtensilsCrossed, title: 'Meal planner and grocery list', text: 'Plan meals around your route and get one shopping list, with amounts added up for everyone eating.', plan: 'Explorer and Pro', tint: c.clayTint, ink: c.clay },
    { icon: Navigation, title: 'Journeys for the big lap', text: 'Link your trips into one long journey, with one dashboard and one Follow link for the lot.', plan: 'Explorer and Pro', tint: c.tealTint, ink: c.teal },
  ];
  return (
    <section style={{ padding: '72px 0', backgroundColor: c.cream }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 24px' }}>
        <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 34px)', fontWeight: 700, color: c.ink, marginBottom: '10px' }}>New in KamperHub</h2>
        <p style={{ fontSize: '17px', color: c.text, marginBottom: '28px', lineHeight: 1.6 }}>Added over the last few months.</p>
        <div className="kh-new">
          {items.map((i) => (
            <div key={i.title} style={{ backgroundColor: c.white, border: `1px solid ${c.sand}`, borderRadius: '16px', padding: '20px', display: 'flex', gap: '16px' }}>
              <div style={{ width: '44px', height: '44px', flexShrink: 0, borderRadius: '12px', backgroundColor: i.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i.icon size={22} color={i.ink} />
              </div>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, color: c.ink, marginBottom: '6px', lineHeight: 1.3 }}>{i.title}</h3>
                <p style={{ fontSize: '15px', color: c.text, lineHeight: 1.5, marginBottom: '8px' }}>{i.text}</p>
                <p style={{ fontSize: '13px', fontWeight: 600, color: i.ink }}>{i.plan}</p>
              </div>
            </div>
          ))}
        </div>
        <a href={`${APP_URL}/whats-new`} style={{ color: c.teal, fontWeight: 700, fontSize: '16px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '22px', padding: '6px 0' }}>
          See everything new <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}

export function HomeVoices() {
  // Quotes from the testimonial bank, trimmed as approved there. First names only.
  const quotes = [
    { text: 'Loving the app so far. Glad I upgraded to the Pro tier — under a $1 per week for peace of mind is a small price to pay.', who: 'Andy, Pro subscriber' },
    { text: "When we do go, we'll be using your app and I'll subscribe before we head off.", who: 'Sharyn and Terry, planning their first lap' },
  ];
  return (
    <section style={{ padding: '72px 0', backgroundColor: forest, color: c.white }}>
      <div className="kh-voices" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px' }}>
        <div>
          <video controls playsInline preload="none" poster="/videos/video-thumbnail.webp"
            style={{ width: '100%', maxWidth: '300px', aspectRatio: '9 / 16', objectFit: 'cover', borderRadius: '20px', display: 'block', margin: '0 auto', backgroundColor: '#14241b' }}>
            <source src="/videos/KamperHub_Landing_Page_Video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div>
          <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 34px)', fontWeight: 700, marginBottom: '12px', lineHeight: 1.2 }}>Built because Scott needed it</h2>
          <p style={{ fontSize: '17px', lineHeight: 1.6, color: 'rgba(255,255,255,0.88)', marginBottom: '8px' }}>
            He was new to caravanning and couldn&apos;t find anything to guide him through weights, loading and towing. So he built KamperHub.
          </p>
          <a href="/about" style={{ color: '#cfe0cf', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 0' }}>
            Read our story <ArrowRight size={17} />
          </a>
          <div style={{ display: 'grid', gap: '24px', marginTop: '28px' }}>
            {quotes.map((q) => (
              <figure key={q.who} style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '20px' }}>
                <blockquote style={{ fontSize: '18px', lineHeight: 1.55 }}>&ldquo;{q.text}&rdquo;</blockquote>
                <figcaption style={{ fontSize: '14px', color: '#cfe0cf', marginTop: '8px' }}>{q.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
