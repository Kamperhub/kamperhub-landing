/**
 * Direct links to blog articles on app.kamperhub.com (S518, 13 Dec 2026).
 *
 * Google had never crawled 93 of the blog's 119 sitemap pages ("URL is unknown to Google"), while
 * the pages on this site are crawled regularly. Plain links from pages Google already visits give
 * each article its own way in, instead of relying on /blog being crawled first. Keep these as
 * plain server-rendered <a href> links: no nofollow, no query string, no click handlers.
 */
const BLOG = 'https://app.kamperhub.com/blog';

type Article = readonly [slug: string, title: string];

const ARTICLES = {
  home: [
    ['weight-compliance-beginners-guide', "Caravan Weight Compliance: A Beginner's Guide"],
    ['can-my-car-tow-this-caravan-vehicle-matching', 'Can My Car Tow This Caravan?'],
    ['pre-departure-checklist-caravan', 'The Ultimate Caravan Pre-Departure Checklist'],
    ['caravan-insurance-guide-australia', "Caravan Insurance in Australia: What's Covered"],
    ['big-lap-cost-australia-budget-breakdown-2026', 'How Much Does the Big Lap Cost?'],
    ['free-camping-beginners-guide-australia', "Free Camping in Australia: A Beginner's Guide"],
    ['battery-upgrade-caravan-lithium', 'Upgrading Your Caravan Battery to Lithium'],
    ['starlink-for-caravans-australia-complete-guide', 'Starlink for Caravans: Is It Worth It?'],
  ],
  auWeight: [
    ['caravan-weight-limits-explained-gvm-atm-gcm-towball', 'Caravan Weight Limits Explained: GVM, ATM, GCM and Towball'],
    ['choosing-tow-vehicle-for-caravan', 'How to Choose the Right Tow Vehicle'],
    ['prado-250-towing-2900kg-caravan-weight-compliance', 'Prado 250 Towing a 2.9t Caravan'],
    ['towing-caravan-with-isuzu-dmax-x-terrain-first-time-guide', 'Towing with an Isuzu D-Max X-Terrain'],
    ['towbar-fitting-guide-australia-caravans', 'Towbar Fitting Guide'],
    ['buying-caravan-dealer-vs-private-sale-australia', 'Buying a Caravan: Dealer vs Private Sale'],
  ],
  auTowing: [
    ['first-time-towing-caravan-solo-beginner-confidence-guide', 'First Time Towing a Caravan on Your Own'],
    ['tyre-safety-towing-caravan', 'Caravan Tyre Safety: Pressures, Blowouts and Load Ratings'],
    ['caravan-electric-brake-wiring-troubleshooting', 'Caravan Electric Brake Wiring: Find and Fix Faults'],
    ['caravan-storm-hail-wind-safety', 'Caravanning in Storms: Hail, Wind and Flash Flooding'],
    ['fix-caravan-reversing-camera-dropping-out', 'Fix a Reversing Camera That Keeps Dropping Out'],
    ['best-uhf-radios-tow-vehicles-caravan', 'Best UHF Radios for Tow Vehicles'],
  ],
  auLoading: [
    ['towing-caravan-full-water-tanks-empty-stability-weight-guide', 'Should You Tow With Full Water Tanks?'],
    ['how-to-stabilise-caravan-stop-rocking-wobbling', 'How to Stabilise Your Caravan'],
    ['pop-top-vs-hard-top-caravan-pros-cons', 'Pop Top vs Hard Top Caravan'],
    ['how-to-size-caravan-power-system', 'How to Size Your Caravan Power System'],
    ['best-caravan-solar-panels-australia-2026', 'Best Caravan Solar Panels in Australia'],
    ['best-dual-zone-fridge-freezer-caravan-comparison', 'Best Dual Zone Fridge Freezers for Caravans'],
  ],
  auNewVan: [
    ['new-caravan-pre-delivery-inspection-handover-checklist-insurance-guide', 'Picking Up a New Caravan: Inspection and Handover'],
    ['caravan-warranty-dispute-consumer-rights-escalation-guide-australia', 'Caravan Warranty Dispute? How to Escalate'],
    ['caravan-front-seal-water-leak-fix', 'Water Leaking Through the Front Seal'],
    ['12v-caravan-electrical-problems-fix-yourself', '12V Electrical Problems You Can Fix Yourself'],
    ['caravan-water-pump-not-working-troubleshooting-guide', 'Caravan Water Pump Not Working?'],
    ['how-to-store-caravan-rv-long-term', 'How to Store Your Caravan for 6 Months'],
  ],
  auTrips: [
    ['fuel-anxiety-caravan-guide', 'How to Never Run Out of Fuel on a Caravan Trip'],
    ['top-10-fuel-saving-tips-for-caravan-travel', 'Top 10 Fuel-Saving Tips for Caravan Travel'],
    ['free-camping-australia-find-legal-campsites', 'Free Camping in Australia: Finding Campsites'],
    ['how-long-will-180-litres-of-water-last-free-camping', 'How Long Will 180 Litres of Water Last?'],
    ['interstate-quarantine-guide-caravanners', "What You Can't Take Across State Borders"],
    ['snake-bite-kit-caravan-camping-australia-first-aid-guide', 'Snake Bite Kits for Caravanning'],
  ],
  usWeight: [
    ['rv-towing-weight-limits-explained-gvwr-gcwr-tongue-weight', 'RV Towing Weight Limits Explained'],
    ['can-my-truck-tow-this-trailer-vehicle-matching', 'Can My Truck Tow This Trailer?'],
    ['rv-towing-101-gvwr-gcwr-tongue-weight', 'RV Towing 101: GVWR, GCWR and Tongue Weight'],
    ['first-time-rv-owner-checklist', 'First-Time RV Owner Checklist'],
  ],
  usTowing: [
    ['first-time-towing-a-travel-trailer-on-your-own-a-practical-guide-for-building-co', 'First Time Towing a Travel Trailer on Your Own'],
    ['rv-tire-safety-blowout-prevention-pressure', 'RV Tire Safety: Blowouts and Pressure'],
    ['travel-trailer-electric-brake-wiring-how-to-diagnose-and-fix-common-problems', 'Travel Trailer Electric Brake Wiring'],
    ['the-ultimate-travel-trailer-pre-departure-checklist-dont-leave-without-checking-these', 'Travel Trailer Pre-Departure Checklist'],
  ],
  usLoading: [
    ['should-you-tow-your-travel-trailer-with-full-water-tanks-what-new-rvers-need-to-know', 'Should You Tow With Full Water Tanks?'],
    ['how-to-size-your-travel-trailer-power-system-without-getting-it-wrong', 'How to Size Your Travel Trailer Power System'],
    ['best-travel-trailer-solar-panels-in-the-us-2026-buying-guide', 'Best Travel Trailer Solar Panels in the US'],
    ['pop-top-vs-hard-top-travel-trailer-pros-cons-and-how-to-decide', 'Pop Top vs Hard Top Travel Trailer'],
  ],
  usFix: [
    ['12v-rv-electrical-problems-diy-fixes', '12V RV Electrical Problems and DIY Fixes'],
    ['travel-trailer-water-pump-not-working-heres-what-to-check', 'Travel Trailer Water Pump Not Working?'],
    ['travel-trailer-air-conditioner-reliability-which-brands-last-and-which-dont', 'Travel Trailer Air Conditioner Reliability'],
    ['how-to-clean-your-travel-trailer-awning-and-remove-mold-without-damaging-it', 'How to Clean Your Travel Trailer Awning'],
  ],
  usTrips: [
    ['cross-country-rv-trip-cost-budget-2026', 'How Much Does a Cross-Country RV Trip Cost?'],
    ['top-10-rv-road-trips-usa', 'Top 10 RV Road Trips in the USA'],
    ['boondocking-beginners-free-camping-america', 'Boondocking for Beginners'],
    ['fuel-anxiety-is-real-how-to-never-run-out-on-a-travel-trailer-trip', 'How to Never Run Out of Fuel on an RV Trip'],
    ['starlink-for-travel-trailers-how-it-works-what-it-costs-and-is-it-worth-it', 'Starlink for Travel Trailers'],
  ],
} satisfies Record<string, readonly Article[]>;

export type ArticleSet = keyof typeof ARTICLES;

export default function ArticleLinks({ set }: { set: ArticleSet }) {
  const articles: readonly Article[] = ARTICLES[set];
  return (
    <section aria-label="Helpful articles" style={{ padding: '56px 24px', backgroundColor: '#FFFFFF' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#3d3229', margin: '0 0 20px' }}>Helpful Articles</h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '4px 32px' }}>
          {articles.map(([slug, title]) => (
            <li key={slug}>
              <a href={`${BLOG}/${slug}`} style={{ display: 'block', padding: '10px 0', color: '#3d8b8b', textDecoration: 'none', fontSize: '16px', fontWeight: '500', lineHeight: '1.5' }}>{title}</a>
            </li>
          ))}
        </ul>
        <a href={BLOG} style={{ display: 'inline-block', marginTop: '12px', padding: '10px 0', color: '#3d3229', fontSize: '16px', fontWeight: '600' }}>All articles</a>
      </div>
    </section>
  );
}
