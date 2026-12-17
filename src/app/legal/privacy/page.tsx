'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

const colors = {
  primary: '#6b8e6b',
  white: '#FFFFFF',
  gray: { 200: '#e5e7eb', 500: '#6b7280', 700: '#374151' }
};

export default function PrivacyPolicyPage() {
  const lastUpdated = '17 December 2026';

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      {/* Navigation */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, backgroundColor: colors.primary, zIndex: 1000 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/"><Image src="/logo.png" alt="KamperHub" width={140} height={50} priority /></Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a href="https://app.kamperhub.com/login" style={{ padding: '10px 20px', color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: '500' }}>Log In</a>
            <a href="https://app.kamperhub.com/signup" style={{ padding: '10px 24px', backgroundColor: colors.white, color: colors.primary, textDecoration: 'none', fontWeight: '600', borderRadius: '10px', fontSize: '14px' }}>Get Started Free</a>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div style={{
        padding: '100px 20px 24px',
        borderBottom: '1px solid #f3f4f6'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link href="/" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#6b8e6b',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '16px'
          }}>
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', margin: 0 }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
            Last updated: {lastUpdated}
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{
        padding: '32px 20px 96px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

          {/* Keep in step with kamperhub-app src/app/legal/privacy/page.tsx: same text,
              plus the YouTube section below, which applies to this site only. */}
          {/* Introduction */}
          <section>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              KamperHub ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our caravan travel planning application and website (collectively, the "Service").
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', marginTop: '16px' }}>
              By using KamperHub, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our Service.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              1. Information We Collect
            </h2>
            
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
              1.1 Personal Information You Provide
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              When you register for an account or use our Service, we may collect:
            </p>
            <ul style={{ color: '#374151', lineHeight: '1.7', margin: 0, paddingLeft: '24px' }}>
              <li>Name and email address</li>
              <li>Password (stored securely using encryption)</li>
              <li>Payment information (processed securely by Stripe)</li>
              <li>Vehicle and caravan details you add to your garage</li>
              <li>Trip plans, routes, and travel preferences</li>
              <li>Traveller profiles and companion information</li>
              <li>Inventory lists and weight calculations</li>
              <li>Financial records and expense tracking data</li>
              <li>Trip Journal posts: your notes, photos, and the stop or town each post is linked to (see section 1.4)</li>
            </ul>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '24px 0 12px 0' }}>
              1.2 Automatically Collected Information
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              When you access our Service, we may automatically collect:
            </p>
            <ul style={{ color: '#374151', lineHeight: '1.7', margin: 0, paddingLeft: '24px' }}>
              <li>Device information (browser type, operating system)</li>
              <li>IP address and general location data</li>
              <li>Usage data (pages visited, features used, time spent)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h3 id="health-information" style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '24px 0 8px 0' }}>
              1.3 Health and emergency information about travellers
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              If you add travellers to your trips, you can choose to record sensitive details about them: allergies, medications, medical notes, dietary requirements, date of birth, gender, weight and an emergency contact. All of this is optional.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              Only add details about another person with their permission, or for a child in your care. A traveller can also fill in their own profile through a private link we email them. Those details go to the person who invited them.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              We use these details to suggest packing items for your trips and so you have them on hand in an emergency. Items made from them, for example &ldquo;Allergies: peanuts&rdquo;, appear in that trip&rsquo;s packing list, so think about this before you share a trip with someone. We do not use these details for advertising, and we do not share them with other companies apart from the services that host our database and keep it running (see section 3). You can edit or delete them at any time, and deleting your account removes them.
            </p>

            <h3 id="trip-journal" style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '24px 0 8px 0' }}>
              1.4 Trip Journal photos and location
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Photos.</em> Before a photo is uploaded, your phone resizes it and saves a fresh copy. This removes the hidden details phones store in photos (EXIF), including where the photo was taken. If your phone can&rsquo;t make that copy, the photo is not uploaded. If a photo does carry a location, the app reads it on your phone to suggest which stop the post belongs to. The location itself is not uploaded.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Your location.</em> If you tap to use your location, your phone shares its position once. We use it to find the nearest planned stop on your trip. If no stop is close, we find the town you are in. To get the town&rsquo;s name we send that position to Google&rsquo;s address lookup (see section 3). We save only the stop, or the town and its centre point (or your position rounded to about 11&nbsp;km). We never save your exact position, and we do not track you between posts. You can choose the stop yourself instead.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              <em>Posts without signal.</em> A post you write with no signal, and an unsent draft, wait on your phone until they are sent. Clearing your browser&rsquo;s site data deletes them.
            </p>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              2. How We Use Your Information
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              We use the information we collect to:
            </p>
            <ul style={{ color: '#374151', lineHeight: '1.7', margin: 0, paddingLeft: '24px' }}>
              <li>Provide, maintain, and improve our Service</li>
              <li>Process your subscription payments</li>
              <li>Send you important updates about your account</li>
              <li>Respond to your enquiries and provide customer support</li>
              <li>Analyse usage patterns to enhance user experience</li>
              <li>Detect and prevent fraud or abuse</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '16px 0 8px 0' }}>
              When you share with other people
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              Some features let you show your information to other people you choose. We only share it when you use one of these features:
            </p>
            <ul style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0', paddingLeft: '24px' }}>
              <li><strong>Household.</strong> People you invite to your household can see and use the garage, trips and inventory you share with the household.</li>
              <li><strong>Sharing a trip or journey.</strong> When you share a trip, the KamperHub member you choose can see it on their own Trips page, including its route, stops, dates and the other trip details shown there. Sharing a journey also shares every trip in it. We email them to say you shared it, with your name and any note you add.</li>
              <li><strong>Email Summary.</strong> When you email a trip summary, the address you type receives the route, itinerary, distances, drive times and overnight stops. They do not need a KamperHub account.</li>
              <li><strong>Travellers.</strong> If you add a traveller&rsquo;s email address, we can send them their packing checklist for your trip.</li>
              <li><strong>Trip Journal Follow link.</strong> If you turn on the Follow link for a trip, anyone who has the link can see a page with your first name, the trip&rsquo;s dates, its planned stops, your journal posts and photos, and a map of the stops and the towns your posts are in. They do not need a KamperHub account. The page does not show or name the start or end of your trip, because that is usually your home, and any post within about 10&nbsp;km of either end is shown with no place. If the trip&rsquo;s name contains the start or end, the page leaves the name out. The page is not listed in search engines, but anyone you forward the link to can open it.</li>
              <li><strong>Following by email.</strong> If you type people&rsquo;s email addresses to invite them to follow your trip, we email each one an invite from KamperHub with your first name and the Follow link, asking whether they would like updates. Updates go only to people who say yes. If they say no, your invites never email them again. People who open your Follow link can also ask to follow by entering their email address. We email them to confirm and send nothing more unless they confirm. Followers who confirm get one morning email on days you post, with your new posts and photos. The photo links in these emails stop working after 30 days. Followers can unsubscribe from any email. You can see your followers, remove any of them, or turn the Follow link off at any time. Turning it off stops the page and the emails.</li>
            </ul>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              Only share with people you trust. You can stop sharing a trip or journey, or remove someone from your household, at any time, but we cannot recall an email that has already been sent.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              <em>If you follow someone&rsquo;s trip.</em> We keep your email address so we can send the trip&rsquo;s updates, and the trip&rsquo;s owner can see it in their list of followers. We use it only for that trip&rsquo;s emails. Unsubscribe from any update email, or email info@kamperhub.com to have it deleted.
            </p>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              3. Third-Party Services
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              We use trusted third-party services to operate KamperHub:
            </p>
            
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Supabase
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              We use Supabase for authentication and database services. Your data is stored securely on Supabase's infrastructure. View their privacy policy at <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>supabase.com/privacy</a>.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Stripe
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              We use Stripe to process payments. We do not store your credit card details. Stripe handles all payment information securely. View their privacy policy at <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>stripe.com/privacy</a>.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Google Maps
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              We use Google Maps services (maps, place search, directions and address lookup) for route planning. Google receives what you search for and the places and routes you plan. We also use Google Cloud Vision to read the text on caravan compliance plate photos you choose to scan, so Google receives that photo. View Google&rsquo;s privacy policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>policies.google.com/privacy</a>.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              YouTube (tutorial videos)
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              Our home page shows tutorial videos hosted on YouTube. Nothing is loaded from YouTube until you press play on a video. When you do, the video plays in YouTube&apos;s privacy-enhanced player (youtube-nocookie.com), and YouTube, which is owned by Google, receives your IP address, browser and device details and may store information on your device to play the video. Google handles this under its own policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>policies.google.com/privacy</a>.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Email (Resend)
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              We use Resend to send email such as account, trip, support and newsletter emails. Resend receives your email address and the content of the messages we send you.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              AI trip itineraries (Anthropic)
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              If you choose &ldquo;Email my itinerary to all travellers&rdquo;, we send Anthropic (the maker of Claude) the details needed to write it: your trip&rsquo;s name, dates and stops (by place name), distances and times, your accommodation bookings (name, nights, cost and whether paid), your vehicle and caravan make and model, and your travellers&rsquo; first names. Your home appears only as your suburb. We do not send surnames, email addresses or phone numbers, your home street address, registration or VIN, insurance details or booking confirmation numbers. We keep the itinerary it writes on your trip so you can send it again; it is removed if you delete the trip or your account. View Anthropic&rsquo;s privacy policy at <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>anthropic.com/legal/privacy</a>.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Weather (Open-Meteo)
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              We use Open-Meteo for weather forecasts. It receives the location of the place you ask about.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Hosting and page-view statistics (Vercel)
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              Vercel hosts our website and app and provides basic page-view statistics and page-speed measurements (how quickly pages load, by page and device type). These do not identify you.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Where these companies are
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              Our service providers, including Stripe, Google, Meta, Resend, Vercel, Anthropic and Open-Meteo, are based overseas and may handle your information outside Australia. Our shop supplier, Dropshipzone, is Australian.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>
              Analytics
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              We measure how people use our Service, including which pages are visited, so we can improve it. We do this with our own page-view records and with the third-party tools described below.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '12px 0 0 0' }}>
              Our own page-view records also cover our online shop at shop.kamperhub.com. They include the pages you view there and the words you type into the shop&rsquo;s search box, and, if you are signed in, they are linked to your KamperHub account. We use them to see which products and searches people are interested in so we can improve the shop&rsquo;s range.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '16px 0 8px 0' }}>
              Meta Pixel (Facebook and Instagram)
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              We use the Meta Pixel on kamperhub.com and throughout the KamperHub app. It tells Meta, the company behind Facebook and Instagram, when you visit our pages and, in the app, when you view the login or sign-up page, complete sign-up, start a subscription checkout or subscribe. We use this to measure and improve our advertising on Facebook and Instagram.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              Meta receives your IP address, browser and device details, the page you are viewing and cookie identifiers, and if you are logged in to Facebook or Instagram it may link this activity to your account. We do not send your name, email address or payment details to Meta through the Pixel. Meta handles this information under its own policy at <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>facebook.com/privacy/policy</a>. You can manage how Meta uses it in your <a href="https://www.facebook.com/adpreferences/ad_settings" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>Facebook ad preferences</a>, or block cookies in your browser settings.
            </p>

            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '16px 0 8px 0' }}>
              KamperHub Shop: Google services
            </h3>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              Our online shop at shop.kamperhub.com has its own privacy policy at <a href="https://shop.kamperhub.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>shop.kamperhub.com/privacy</a>. The Google section of that policy is repeated here.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Google tags.</em> The shop uses the Google tag, which connects it to Google Analytics 4 and Google Ads. Google may place and read cookies in your browser, and may use web beacons or similar technologies, when you visit the shop. Through these, Google receives the pages you view (page addresses can include words you searched for), the page you came from, your IP address and details of your browser and device.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              We also send Google these shop actions: viewing a product (its name, ID and price), adding a product to your cart (the product, quantity and price), starting checkout (your cart total), and completing a purchase (the order total, the currency and an order reference number). This means Google may receive information about transactions made on our shop. We use this to understand how the shop is used and to measure whether Google ads lead to purchases. Personalised advertising is switched off in our Google Analytics property.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Matching purchases to Google ads (enhanced conversions).</em> When you complete a purchase, we also send Google a scrambled copy of the email address on your order. Our server scrambles it with a one-way code (SHA-256 hashing) before it reaches your browser, so the Google tag carries the scrambled code, not your email address. Google compares it with scrambled email addresses of signed-in Google accounts to work out whether the purchase followed a click on one of our Google ads, so we can measure whether our ads work. Google handles this information under its own privacy policy. If the Google tag is blocked in your browser, nothing is sent.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              The tag does not send your name, phone number, delivery address or payment details to Google, and apart from the scrambled code above it does not send your email address. The only other time Google receives your email address is Google Customer Reviews, below, which happens only if you choose it.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Google Customer Reviews.</em> After you pay, the order confirmation page may show a tick box asking whether you would like Google to email you a short survey about your order. It stays unticked unless you tick it. If you tick it, we send Google your order number, email address, delivery country and the estimated delivery date. Google may then email you a survey once your order is due to arrive, and may place and read cookies or use similar technologies in connection with the survey. Google handles this information under its own privacy policy. If you leave the box unticked, we do not send Google your email address or delivery details for this purpose.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Google product feed.</em> We send Google, through Google Merchant Center, a feed of our products: names, descriptions, images, prices, shipping costs, availability, brand and weight. It contains no customer information.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              <em>Managing cookies and your options.</em> You can block or delete cookies in your browser settings. Blocking them may stop parts of the shop working, such as staying signed in. To control how Google uses information for advertising, use Google&rsquo;s Ads Settings at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>adssettings.google.com</a>. To stop Google Analytics collecting data about your visits, you can install Google&rsquo;s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>opt-out browser add-on</a>. The shop has no cookie banner or on-site opt-out switch, so these browser and Google settings are your options.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              To learn more, see <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>Google&rsquo;s privacy policy</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" style={{ color: '#6b8e6b' }}>how Google uses information from sites that use its services</a>.
            </p>
          </section>

          {/* Affiliate Links */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              4. Affiliate Links and Partnerships
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              KamperHub may contain affiliate links to third-party products and services. If you click on an affiliate link and make a purchase, we may receive a commission at no additional cost to you. These partnerships help support the ongoing development of our Service. We only recommend products and services we believe may be valuable to our users.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              5. Cookies and Tracking Technologies
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              We use cookies and similar technologies to:
            </p>
            <ul style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0', paddingLeft: '24px' }}>
              <li>Keep you signed in to your account</li>
              <li>Remember your preferences</li>
              <li>Analyse how our Service is used, including visits and purchases on our online shop (see KamperHub Shop: Google services above)</li>
              <li>Measure our advertising on Facebook and Instagram (see Meta Pixel above)</li>
              <li>Improve your experience</li>
            </ul>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              You can control cookies through your browser settings. However, disabling certain cookies may affect the functionality of our Service.
            </p>
          </section>

          {/* Data Security */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              6. Data Security
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. This includes using HTTPS encryption, secure password hashing, and regular security reviews. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          {/* Data Retention */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              7. Data Retention
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              We keep your account information for as long as your account is open.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              When you delete your account (Account &gt; Privacy &amp; Security &gt; Delete My Account), we cancel any subscription first, then remove your trips, garage, travellers, expenses, favourites and settings, your Trip Journal posts and photos, your Follow links and their followers&rsquo; email addresses, your support conversations, and any email sign-ups under your address, including trips you follow. Finished shop orders are kept as a financial record, but your name, address, phone number and email are removed from them. If you have a shop order that is still being prepared, we ask you to wait until it ships or cancel it first, because we still need your delivery address.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              Usage statistics that no longer identify you may be kept. Copies of our database kept as backups are removed as those backups expire.
            </p>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              If you are not a member, for example you wrote to us or joined a mailing list, email info@kamperhub.com and we will delete your records.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              8. Your Rights Under Australian Privacy Law
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 12px 0' }}>
              Under the Privacy Act 1988 (Cth) and Australian Privacy Principles (APPs), you have the right to:
            </p>
            <ul style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0', paddingLeft: '24px' }}>
              <li>Access your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt out of marketing communications</li>
              <li>Lodge a complaint with the Office of the Australian Information Commissioner (OAIC)</li>
            </ul>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              You can use two of these yourself at any time. <em>Access:</em> Account &gt; Privacy &amp; Security &gt; Export My Data downloads a copy of the information we hold about you as a file. It includes your support conversations if you sign in with Google; otherwise email us from your account address and we will send them, because we cannot confirm that address is yours. <em>Deletion:</em> Account &gt; Privacy &amp; Security &gt; Delete My Account. For anything else, or if you are not a member, contact us at <a href="mailto:info@kamperhub.com" style={{ color: '#6b8e6b' }}>info@kamperhub.com</a> and we will reply within 30 days.
            </p>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              9. Children's Privacy
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              KamperHub is for adults aged 18 or over, and children cannot create accounts. A parent or carer can add a child as a traveller on their trips, for example with their name, date of birth or allergies. That information is provided and managed by the adult, is covered in section 1.3, and can be edited or deleted at any time. If you believe a child has created an account, contact us and we will delete it.
            </p>
          </section>

          {/* Changes to This Policy */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              10. Changes to This Privacy Policy
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: 0 }}>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          {/* Contact Us */}
          <section>
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              11. Contact Us
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.7', margin: '0 0 16px 0' }}>
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div style={{ 
              backgroundColor: '#f9fafb', 
              borderRadius: '12px', 
              padding: '20px',
              border: '1px solid #e5e7eb'
            }}>
              <p style={{ color: '#111827', fontWeight: '600', margin: '0 0 8px 0' }}>KamperHub</p>
              <p style={{ color: '#374151', margin: '0 0 4px 0' }}>
                Email: <a href="mailto:info@kamperhub.com" style={{ color: '#6b8e6b' }}>info@kamperhub.com</a>
              </p>
              <p style={{ color: '#374151', margin: 0 }}>
                Postal Address: PO Box 5219, Algester QLD 4115, Australia
              </p>
            </div>
          </section>

          {/* Related Links */}
          <section style={{
            borderTop: '1px solid #e5e7eb',
            paddingTop: '32px',
            marginTop: '16px'
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
              Related Policies
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link href="/legal/terms" style={{ color: '#6b8e6b', textDecoration: 'none' }}>
                Terms of Service →
              </Link>
              <Link href="/legal/refunds" style={{ color: '#6b8e6b', textDecoration: 'none' }}>
                Refund Policy →
              </Link>
            </div>
          </section>

        </div>
      </div>

      {/* Footer */}
      <footer style={{ padding: '48px 0', backgroundColor: colors.primary }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div style={{ display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.95)', padding: '8px 12px', borderRadius: '8px', marginBottom: '16px' }}><Image src="/logo.png" alt="KamperHub" width={140} height={50} /></div>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '14px' }}>The all-in-one app for caravan travellers.</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: '24px' }}>© {new Date().getFullYear()} KamperHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
