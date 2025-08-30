'use client';
import { useEffect, useMemo, useState } from 'react';

/**
 * Mobile-friendly React one-pager (iPhone 15 ready)
 * - Single column on small screens
 * - Larger tap targets & readable sizes
 * - Safe-area padding for notch devices
 */

const REQUIREMENTS = [
  { key: 'customerApps', label: 'Customer App (iOS + Android)', detail: 'Browse, cart, checkout, delivery slot, order tracking, push notifications.' },
  { key: 'deliveryApp', label: 'Delivery App (Drivers we hire)', detail: 'Assigned orders, navigation, status updates, proof of delivery (photo/OTP/signature).' },
  { key: 'adminPanel', label: 'Admin/Staff Panel', detail: 'Products, inventory, orders, staff, customers, basic analytics.' },
  { key: 'website', label: 'Website Storefront', detail: 'SEO, online ordering, same catalog as app.' },
  { key: 'payments', label: 'Payment Gateways', detail: 'Stripe/PayPal + local (e.g., iDEAL via Mollie/Shopify app).' },
  { key: 'push', label: 'Push Notifications', detail: 'Order confirmations, on-the-way, delivered.' },
  { key: 'backend', label: 'Backend & Hosting', detail: 'API, database, auth, notifications, file storage.' },
  { key: 'storeSubmission', label: 'App Store / Play Submission', detail: 'Listings, screenshots, signing, policy compliance.' },
  { key: 'source', label: 'Source Code Ownership', detail: 'We own code & repos, not just a hosted instance.' },
];

// === Your vendors (updated list you asked for) ===
const INITIAL_VENDORS = [
  {
    name: 'Md. Al Amin (shahid32324)',
    url: 'https://www.fiverr.com/shahid32324/unique-restaurant-grocery-and-cafe-website',
    strengths: ['WordPress/WooCommerce storefront', 'Payment setup', 'Fast turnaround'],
    weaknesses: ['No mobile apps', 'No delivery interface', 'Limited custom admin'],
    startPriceEUR: 72,
    fitScore: 1.5,
    tags: ['Website only','WooCommerce'],
  },
  {
    name: 'Nishat Sharma (nishat_fever)',
    url: 'https://www.fiverr.com/nishat_fever/start-a-food-ordering-website',
    strengths: ['Shopify storefront', 'Menu/catalog setup', 'Payments, pickup/delivery options'],
    weaknesses: ['No mobile apps', 'No driver app', 'Shopify backend only'],
    startPriceEUR: 135,
    fitScore: 2,
    tags: ['Website only','Shopify'],
  },
  {
    name: 'VisticSolutions (vrgroups)',
    url: 'https://www.fiverr.com/vrgroups/develop-grocery-delivery-app-online-grocery-store-multivendor-grocery-app',
    strengths: ['Customer, Merchant, and Driver apps','Real-time tracking and push notifications','Multivendor-ready (can be customized to single vendor)'],
    weaknesses: ['Website not included','Payment gateways not clearly listed','Source code and submission need confirmation'],
    startPriceEUR: 900,
    fitScore: 4,
    tags: ['Full app suite','Multivendor'],
  },
  {
    name: 'iTechnoLabs (pankaj711)',
    url: 'https://www.fiverr.com/pankaj711/develop-a-online-food-ordering-mobile-application',
    strengths: ['Customer iOS & Android apps','Backend + Admin panel','Payments (Stripe, PayPal, GPay, Apple Pay, Razorpay)','Push notifications, store submissions','Source code included'],
    weaknesses: ['No website storefront','Driver app inclusion needs confirmation'],
    startPriceEUR: 600,
    fitScore: 4.5,
    tags: ['Full app package','React Native / Flutter'],
  },
  {
    name: 'Kunal Khurana (kunalkhurana401, Fiverr Pro)',
    url: 'https://www.fiverr.com/kunalkhurana401/provide-you-with-a-game-changer-food-delivery-app',
    strengths: ['Cross-platform apps (iOS/Android)','App design, icon, splash, submission','Source code ownership','Fast delivery + unlimited revisions','Push notifications, coupons, ratings, tracking'],
    weaknesses: ['No dedicated delivery driver app','No admin panel','No website storefront'],
    startPriceEUR: 225,
    fitScore: 4,
    tags: ['Mobile Apps only','Fiverr Pro'],
  },
  {
    name: 'Royalscan (Mohammad, Fiverr Pro)',
    url: 'https://www.fiverr.com/royalscan/build-an-online-food-delivery-or-ordering-platform-for-you',
    strengths: ['Customer + Merchant + Driver apps','Responsive web storefront','Admin panel + auto-dispatch','Payment gateways (PayPal/Stripe)','Lifetime maintenance + multi-language'],
    weaknesses: ['Backend hosting and app submission need confirmation'],
    startPriceEUR: 268,
    fitScore: 5,
    tags: ['Full end-to-end','Fiverr Pro','Hybrid React Native'],
  },
  {
    name: 'Zainijdev (Zayn)',
    url: 'https://www.fiverr.com/zainijdev/on-demand-grocery-delivery-mobile-app-development',
    strengths: ['Customer + Driver hybrid apps','Backend modules + admin panel','Secure in-app payments, push, real-time tracking','Fast delivery (7 days)','Source code included'],
    weaknesses: ['No website storefront','Hosting not specified'],
    startPriceEUR: 449,
    fitScore: 4.5,
    tags: ['Mobile + Admin','Flutter','Hybrid apps'],
  },
  {
    name: 'Codemonkz (Jay)',
    url: 'https://www.fiverr.com/codemonkz/provide-a-grocery-delivery-app-like-grofers-ondoor',
    strengths: ['Customer, Delivery, Store, and Admin apps','AI-powered route optimization','Push notifications','Two months free support + training','Source code + NDA'],
    weaknesses: ['Website storefront unclear','Hosting details not explicit'],
    startPriceEUR: 1348,
    fitScore: 5,
    tags: ['Full-suite','AI features','React Native hybrid'],
  },
  {
    name: 'Jyoti_E (EmerX Services)',
    url: 'https://www.fiverr.com/jyoti_emerx/develop-react-native-ios-and-android-apps',
    strengths: ['Hybrid customer + delivery apps','Vendor panel + Admin panel','Multiple payments, push, tracking','1 month free support','Large dev team (15 people)'],
    weaknesses: ['No website storefront','Hosting/backend details to clarify'],
    startPriceEUR: 1707,
    fitScore: 4.5,
    tags: ['Enterprise-level','Hybrid','Full-stack mobile + admin'],
  },
];

// === Updated price ranges (reflecting your vendors) ===
const PRICE_RANGES = {
  website:        { label: 'Website Storefront', min: 100, max: 500 },
  customerApps:   { label: 'Customer Apps (iOS + Android)', min: 500, max: 1800 },
  deliveryApp:    { label: 'Delivery App (Drivers)', min: 300, max: 900 },
  adminPanel:     { label: 'Admin/Staff Panel', min: 300, max: 1000 },
  payments:       { label: 'Payment Gateway Integration', min: 100, max: 400 },
  push:           { label: 'Push Notifications', min: 50,  max: 200 },
  backend:        { label: 'Backend/API & Infrastructure (one-time setup)', min: 200, max: 800 },
  storeSubmission:{ label: 'App Store/Play Submission', min: 100, max: 300 },
  source:         { label: 'Source Code & Repo Setup', min: 0,   max: 200 },
  monthly:        { label: 'Hosting/Support (monthly)', min: 50,  max: 200, monthly: true },
};

const fmt = (n) => `€${n.toLocaleString('de-DE')}`;
const badgeColor = (score) => (score >= 3.5 ? '#22c55e' : score >= 2.5 ? '#f59e0b' : '#ef4444');

// --- small hook to detect mobile
function useIsMobile(breakpoint = 900) {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < breakpoint : false);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);
  return isMobile;
}

function VendorCard({ v, isMobile }) {
  const color = badgeColor(v.fitScore);
  return (
    <div style={{...styles.card, padding: isMobile ? 14 : 18}}>
      <div style={{ position: 'absolute', top: 12, right: 12, border: `1px solid ${color}55`, color, padding: '6px 10px', borderRadius: 12, fontWeight: 700, fontSize: 12 }}>
        Fit: {v.fitScore}/5
      </div>
      <h4 style={{ margin: 0, fontSize: isMobile ? 15 : 16, lineHeight: 1.25 }}>
        <a href={v.url} target="_blank" rel="noopener noreferrer" style={styles.link}>{v.name}</a>
      </h4>
      <div style={{ color: '#99b2c6', fontSize: 12, marginTop: 4 }}>Starting ~{v.startPriceEUR ? fmt(v.startPriceEUR) : '—'}</div>
      <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {(v.tags || []).map((t) => (
          <span key={t} style={styles.tag}>{t}</span>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 10, marginTop: 12 }}>
        <div>
          <div style={styles.muted}>Strengths</div>
          <ul style={styles.ul}>{(v.strengths || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
        <div>
          <div style={styles.muted}>Weaknesses</div>
          <ul style={styles.ul}>{(v.weaknesses || []).map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

function Estimator({ isMobile }) {
  const [selected, setSelected] = useState(Object.fromEntries(Object.keys(PRICE_RANGES).map((k) => [k, true])));
  const toggle = (k) => setSelected((s) => ({ ...s, [k]: !s[k] }));
  const selectAll = () => setSelected(Object.fromEntries(Object.keys(PRICE_RANGES).map((k) => [k, true])));
  const clearAll = () => setSelected(Object.fromEntries(Object.keys(PRICE_RANGES).map((k) => [k, false])));

  const totals = useMemo(() => {
    return Object.entries(selected).reduce(
      (acc, [k, on]) => {
        if (!on) return acc;
        const pr = PRICE_RANGES[k];
        if (pr.monthly) {
          acc.monthlyMin += pr.min;
          acc.monthlyMax += pr.max;
        } else {
          acc.oneMin += pr.min;
          acc.oneMax += pr.max;
        }
        acc.rows.push({ label: pr.label, min: pr.min, max: pr.max, monthly: !!pr.monthly });
        return acc;
      },
      { oneMin: 0, oneMax: 0, monthlyMin: 0, monthlyMax: 0, rows: [] }
    );
  }, [selected]);

  return (
    <div style={{...styles.card, padding: isMobile ? 14 : 18}}>
      <div style={styles.kicker}>Estimator</div>
      <h2 style={{...styles.h2, fontSize: isMobile ? 18 : 20}}>Pick Service Tiers</h2>

      <div>
        {Object.entries(PRICE_RANGES).map(([k, pr]) => (
          <label key={k} style={{...styles.switch, padding: isMobile ? '10px 8px' : '12px 10px'}}>
            <input
              type="checkbox"
              checked={selected[k]}
              onChange={() => toggle(k)}
              style={{ transform: 'scale(1.25)' }}
            />
            <span style={{ fontSize: isMobile ? 14 : 15 }}>{pr.label}</span>
            <span style={{ marginLeft: 'auto', color: '#bcd0df', fontVariantNumeric: 'tabular-nums', fontSize: isMobile ? 13 : 14 }}>
              {pr.monthly ? `${fmt(pr.min)}–${fmt(pr.max)} / mo` : `${fmt(pr.min)}–${fmt(pr.max)}`}
            </span>
          </label>
        ))}
      </div>

      <div style={styles.rangeRow}>
        <span>Estimated total (one-time):</span>
        <span style={{...styles.total, fontSize: isMobile ? 20 : 22}}>{fmt(totals.oneMin)} – {fmt(totals.oneMax)}</span>
      </div>
      <div style={styles.rangeRow}>
        <span>Monthly (optional):</span>
        <span style={{...styles.num, fontSize: isMobile ? 14 : 15}}>{fmt(totals.monthlyMin)} – {fmt(totals.monthlyMax)} / mo</span>
      </div>

      <h3 style={{...styles.h3, fontSize: isMobile ? 15 : 16}}>Breakdown</h3>
      <div style={{ fontSize: isMobile ? 12.5 : 13, color: '#cfe1f2' }}>
        {totals.rows.map((r) => (
          <div key={r.label}>
            {r.label}: {fmt(r.min)}–{fmt(r.max)}{r.monthly ? ' / mo' : ''}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
        <button style={{...styles.btn, minHeight: 44}} onClick={selectAll}>Select common stack</button>
        <button style={{...styles.btn, minHeight: 44}} onClick={clearAll}>Clear</button>
      </div>
      <p style={{ fontSize: 12, color: '#9cb5c9', marginTop: 8 }}>
        Numbers reflect single-vendor, white-label–leaning implementations typical for Fiverr. Adjust ranges in PRICE_RANGES.
      </p>
    </div>
  );
}

export default function App() {
  const isMobile = useIsMobile(900);

  return (
    <div
      style={{
        ...styles.page,
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}
    >
      <header style={{...styles.header, padding: isMobile ? '22px 14px' : '28px 16px'}}>
        <div style={styles.container}>
          <h1 style={{ margin: 0, fontSize: isMobile ? 22 : 28, lineHeight: 1.15 }}>Grocery Delivery – Shortlist & Price Estimator</h1>
          <p style={{ margin: 6, color: '#8aa0b2', fontSize: isMobile ? 13.5 : 14.5 }}>
            Single-vendor grocery setup (our drivers). Compare candidates and estimate budget.
          </p>
        </div>
      </header>

      <main style={{...styles.section, padding: isMobile ? '16px 12px' : '22px 16px'}}>
        <div
          style={{
            ...styles.container,
            display: 'grid',
            gap: isMobile ? 12 : 16,
            gridTemplateColumns: isMobile ? '1fr' : '1.1fr .9fr'
          }}
        >
          <div style={{...styles.card, padding: isMobile ? 14 : 18}}>
            <div style={styles.kicker}>Our Requirements</div>
            <h2 style={{...styles.h2, fontSize: isMobile ? 18 : 20}}>Scope We’re Building</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {REQUIREMENTS.map((r) => (
                <li key={r.key} style={{ padding: isMobile ? '8px 0' : '10px 0', borderBottom: '1px dashed #223242' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={styles.dot} />
                    <div>
                      <strong style={{ fontSize: isMobile ? 14.5 : 15.5 }}>{r.label}</strong>
                      <div style={{ fontSize: isMobile ? 12.5 : 13.5, color: '#9cb5c9' }}>{r.detail}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <h3 style={{...styles.h3, marginTop: 16, fontSize: isMobile ? 15 : 16}}>Shortlisted Fiverr Sellers</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: isMobile ? 10 : 12 }}>
              {INITIAL_VENDORS.map((v) => (
                <VendorCard key={v.url} v={v} isMobile={isMobile} />
              ))}
            </div>
            <p style={{ fontSize: isMobile ? 12 : 12, color: '#9cb5c9', marginTop: 8 }}>
              Edit <code>INITIAL_VENDORS</code> in the code to add/remove candidates. Fit scores are our internal estimates.
            </p>
          </div>

          <Estimator isMobile={isMobile} />
        </div>
      </main>

      <footer style={{...styles.footer, padding: isMobile ? 12 : 16}}>
        One-pager for internal vendor evaluation & budget planning.
      </footer>
    </div>
  );
}

const styles = {
  page: { fontFamily: 'Inter, system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif', background: 'linear-gradient(180deg,#0b0f14,#0c1118 35%,#0b0f14 100%)', color: '#e6eef6', minHeight: '100dvh', WebkitTapHighlightColor: 'transparent' },
  header: { borderBottom: '1px solid #15212e', background: 'radial-gradient(1000px 400px at 15% -10%,rgba(91,212,255,.15),transparent)' },
  container: { maxWidth: 1100, margin: '0 auto' },
  section: {},
  card: { position: 'relative', background: '#121923', border: '1px solid #1a2733', borderRadius: 18, padding: 18, boxShadow: '0 8px 24px rgba(0,0,0,.25)' },
  kicker: { color: '#9edfff', textTransform: 'uppercase', fontWeight: 700, fontSize: 11, letterSpacing: '.12em' },
  h2: { fontSize: 20, margin: '6px 0 10px' },
  h3: { fontSize: 16, margin: '12px 0 8px', color: '#bcd0df' },
  link: { color: '#7fd0ff', textDecoration: 'none' },
  tag: { fontSize: 11, padding: '6px 10px', border: '1px solid #294055', borderRadius: 999, color: '#cfe6f7' },
  muted: { color: '#9cb5c9', fontSize: 12 },
  ul: { margin: '6px 0 0 16px', padding: 0 },
  switch: { display: 'flex', alignItems: 'center', gap: 12, margin: '8px 0', borderRadius: 12, background: '#101720', border: '1px solid #1b2734' },
  rangeRow: { display: 'flex', justifyContent: 'space-between', color: '#bcd0df', fontSize: 13, marginTop: 8 },
  total: { fontSize: 22, fontWeight: 700 },
  num: { fontVariantNumeric: 'tabular-nums' },
  btn: { background: '#0f1722', border: '1px solid #1e2c3b', color: '#d2e7f7', padding: '12px 16px', borderRadius: 14, cursor: 'pointer', width: 'fit-content' },
  footer: { color: '#8aa0b2', fontSize: 12, textAlign: 'center' },
  dot: { width: 8, height: 8, borderRadius: '50%', marginTop: 6, background: '#5bd4ff', flex: '0 0 8px' },
};
