import { writeFileSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DIR = dirname(fileURLToPath(import.meta.url));
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function svgHormuz() {
  return `<svg viewBox="0 0 460 126" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="460" height="126" rx="8" fill="#C7E2F4"/>
    <path d="M0 0 L460 0 L460 38 L370 33 L308 48 L248 28 L178 36 L102 25 L0 33 Z" fill="#DFD1B6" stroke="#574A35" stroke-width="3"/>
    <text x="16" y="24" font-family="Arial,sans-serif" font-size="17" font-weight="900" fill="#1E293B">IRAN · HORMUZ</text>
    <path d="M270 126 L312 86 L342 90 L372 126 Z" fill="#DFD1B6" stroke="#574A35" stroke-width="3"/>
    <path d="M18 76 Q195 52 438 74" fill="none" stroke="#B45309" stroke-width="3" stroke-dasharray="8,5"/>
    <!-- 3 distinct burning oil tankers -->
    <g transform="translate(26,64)">
      <polygon points="0,12 72,12 65,24 7,24" fill="#0F172A"/>
      <rect x="10" y="4" width="14" height="8" fill="#0F172A"/>
      <circle cx="44" cy="5" r="14" fill="#DC2626"/><circle cx="44" cy="5" r="7" fill="#FDE047"/>
    </g>
    <g transform="translate(128,50)">
      <polygon points="0,12 72,12 65,24 7,24" fill="#0F172A"/>
      <rect x="10" y="4" width="14" height="8" fill="#0F172A"/>
      <circle cx="44" cy="5" r="14" fill="#DC2626"/><circle cx="44" cy="5" r="7" fill="#FDE047"/>
    </g>
    <g transform="translate(226,62)">
      <polygon points="0,12 72,12 65,24 7,24" fill="#0F172A"/>
      <rect x="10" y="4" width="14" height="8" fill="#0F172A"/>
      <circle cx="44" cy="5" r="14" fill="#DC2626"/><circle cx="44" cy="5" r="7" fill="#FDE047"/>
    </g>
    <!-- Half-submerged spiked sea mine & 3 HIT badge -->
    <g transform="translate(396,62)">
      <circle cx="0" cy="0" r="16" fill="#0F172A" stroke="#DC2626" stroke-width="3"/>
      <line x1="0" y1="-23" x2="0" y2="23" stroke="#0F172A" stroke-width="4.5"/>
      <line x1="-23" y1="0" x2="23" y2="0" stroke="#0F172A" stroke-width="4.5"/>
      <line x1="-16" y1="-16" x2="16" y2="16" stroke="#0F172A" stroke-width="4.5"/>
      <line x1="-16" y1="16" x2="16" y2="-16" stroke="#0F172A" stroke-width="4.5"/>
    </g>
    <rect x="334" y="92" width="114" height="26" rx="5" fill="#B91C1C"/>
    <text x="391" y="110" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="900" fill="#FFFFFF">3 SHIPS HIT</text>
  </svg>`;
}

function svgUSJobs() {
  return `<svg viewBox="0 0 460 126" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="460" height="126" rx="8" fill="#E4ECF6"/>
    <line x1="22" y1="84" x2="294" y2="84" stroke="#0F172A" stroke-width="3"/>
    <!-- SEP +3K -->
    <rect x="40" y="80" width="54" height="4" rx="1.5" fill="#475569"/>
    <text x="67" y="73" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="900" fill="#334155">+3K</text>
    <text x="67" y="108" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="900" fill="#1E293B">SEP</text>
    <!-- OCT +144K -->
    <rect x="128" y="24" width="54" height="60" rx="3" fill="#1D4ED8"/>
    <text x="155" y="18" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="900" fill="#1E3A8A">+144K</text>
    <text x="155" y="108" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="900" fill="#1E293B">OCT</text>
    <!-- NOV: dashed +86K forecast above axis + true-scale -6K red drop below -->
    <rect x="216" y="48" width="56" height="36" rx="3" fill="none" stroke="#64748B" stroke-width="3" stroke-dasharray="6,4"/>
    <text x="244" y="41" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="900" fill="#475569">+86K est</text>
    <rect x="216" y="84" width="56" height="8" rx="2" fill="#DC2626"/>
    <text x="244" y="112" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="900" fill="#B91C1C">NOV</text>
    <!-- Right hero badge -->
    <rect x="310" y="12" width="138" height="102" rx="8" fill="#DC2626"/>
    <text x="379" y="50" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#FFFFFF">-6,000</text>
    <text x="379" y="72" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="900" fill="#FFFFFF">JOBS LOST</text>
    <rect x="322" y="81" width="114" height="25" rx="5" fill="#0F172A"/>
    <text x="379" y="99" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="900" fill="#FACC15">4.0% UNEMP</text>
  </svg>`;
}

function svgBitcoinQuantum() {
  return `<svg viewBox="0 0 460 126" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="460" height="126" rx="8" fill="#EAE4FB"/>
    <line x1="18" y1="66" x2="282" y2="66" stroke="#9A3412" stroke-width="3" stroke-dasharray="8,5"/>
    <text x="22" y="58" font-family="Arial,sans-serif" font-size="16" font-weight="900" fill="#9A3412">$50K SUPPORT</text>
    <polyline points="20,20 82,26 138,24 184,48 228,66 266,102" fill="none" stroke="#DC2626" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="266" cy="102" r="8" fill="#DC2626"/>
    <circle cx="48" cy="97" r="22" fill="#D97706"/>
    <text x="48" y="106" text-anchor="middle" font-family="Arial,sans-serif" font-size="26" font-weight="900" fill="#FFFFFF">₿</text>
    <text x="80" y="104" font-family="Arial,sans-serif" font-size="20" font-weight="900" fill="#1E1B4B">&lt;$50K</text>
    <!-- Quantum atom orbitals + open/broken cryptographic padlock -->
    <g transform="translate(372,64)">
      <ellipse cx="0" cy="0" rx="56" ry="21" fill="none" stroke="#5B21B6" stroke-width="3.5" transform="rotate(28)"/>
      <ellipse cx="0" cy="0" rx="56" ry="21" fill="none" stroke="#0369A1" stroke-width="3.5" transform="rotate(-28)"/>
      <circle cx="46" cy="-24" r="5.5" fill="#5B21B6"/>
      <circle cx="-46" cy="-24" r="5.5" fill="#0369A1"/>
      <path d="M-13 -6 L-13 -22 A13 13 0 0 1 13 -22 L13 -16" fill="none" stroke="#1E1B4B" stroke-width="5" stroke-linecap="round"/>
      <rect x="-21" y="-6" width="42" height="32" rx="5" fill="#DC2626" stroke="#1E1B4B" stroke-width="2.5"/>
      <circle cx="0" cy="8" r="5" fill="#FEF08A"/>
      <rect x="-2.5" y="10" width="5" height="9" fill="#FEF08A"/>
    </g>
  </svg>`;
}

function svgSeoulYoon() {
  return `<svg viewBox="0 0 460 126" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="460" height="126" rx="8" fill="#E3E7F7"/>
    <!-- Courthouse pillars -->
    <g transform="translate(18,20)">
      <polygon points="42,0 84,20 0,20" fill="#1E293B"/>
      <rect x="8" y="24" width="10" height="46" fill="#334155"/>
      <rect x="28" y="24" width="10" height="46" fill="#334155"/>
      <rect x="48" y="24" width="10" height="46" fill="#334155"/>
      <rect x="66" y="24" width="10" height="46" fill="#334155"/>
      <rect x="2" y="72" width="80" height="10" rx="2" fill="#0F172A"/>
    </g>
    <!-- High-contrast 30 YRS -> 23 YRS -->
    <rect x="118" y="20" width="176" height="36" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="2.5"/>
    <text x="206" y="45" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="900" fill="#334155">30 YRS</text>
    <line x1="152" y1="50" x2="260" y2="26" stroke="#DC2626" stroke-width="4"/>
    <rect x="118" y="68" width="176" height="40" rx="6" fill="#3730A3"/>
    <text x="206" y="95" text-anchor="middle" font-family="Arial,sans-serif" font-size="23" font-weight="900" fill="#FFFFFF">→ 23 YEARS</text>
    <!-- Unmistakable 4-rotor military quadcopter drone -->
    <g transform="translate(378,63)">
      <line x1="-30" y1="-26" x2="30" y2="26" stroke="#0F172A" stroke-width="6" stroke-linecap="round"/>
      <line x1="30" y1="-26" x2="-30" y2="26" stroke="#0F172A" stroke-width="6" stroke-linecap="round"/>
      <rect x="-14" y="-10" width="28" height="20" rx="5" fill="#3730A3" stroke="#0F172A" stroke-width="3"/>
      <circle cx="-32" cy="-28" r="16" fill="#93C5FD" stroke="#0F172A" stroke-width="3"/>
      <circle cx="32" cy="-28" r="16" fill="#93C5FD" stroke="#0F172A" stroke-width="3"/>
      <circle cx="-32" cy="28" r="16" fill="#93C5FD" stroke="#0F172A" stroke-width="3"/>
      <circle cx="32" cy="28" r="16" fill="#93C5FD" stroke="#0F172A" stroke-width="3"/>
    </g>
  </svg>`;
}

function svgHavanaLeaflets() {
  return `<svg viewBox="0 0 460 126" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="460" height="126" rx="8" fill="#D5F5E3"/>
    <!-- Two small prop planes on upper-left -->
    <g transform="translate(22,18)">
      <polygon points="0,8 48,8 62,14 48,20 8,20 -4,4 6,4" fill="#0369A1"/>
      <rect x="22" y="0" width="12" height="28" rx="3" fill="#075985"/>
      <line x1="65" y1="5" x2="65" y2="23" stroke="#0F172A" stroke-width="3.5"/>
    </g>
    <g transform="translate(88,40) scale(0.82)">
      <polygon points="0,8 48,8 62,14 48,20 8,20 -4,4 6,4" fill="#0284C7"/>
      <rect x="22" y="0" width="12" height="28" rx="3" fill="#0369A1"/>
      <line x1="65" y1="5" x2="65" y2="23" stroke="#0F172A" stroke-width="3.5"/>
    </g>
    <!-- 3 large high-contrast white flyers -->
    <g fill="#FFFFFF" stroke="#0F172A" stroke-width="2.8">
      <rect x="148" y="28" width="24" height="30" rx="3" transform="rotate(14 160 43)"/>
      <rect x="190" y="54" width="24" height="30" rx="3" transform="rotate(-16 202 69)"/>
      <rect x="142" y="78" width="24" height="30" rx="3" transform="rotate(-8 154 93)"/>
    </g>
    <!-- Havana Capitolio Dome anchored flush to bottom y=126 -->
    <g transform="translate(244,34)">
      <line x1="50" y1="0" x2="50" y2="12" stroke="#1E293B" stroke-width="3.5"/>
      <path d="M22,46 Q22,12 50,12 Q78,12 78,46 Z" fill="#1E293B"/>
      <rect x="14" y="46" width="72" height="14" fill="#1E293B"/>
      <rect x="0" y="60" width="100" height="32" fill="#1E293B"/>
      <rect x="12" y="67" width="9" height="25" fill="#D5F5E3"/>
      <rect x="34" y="67" width="9" height="25" fill="#D5F5E3"/>
      <rect x="56" y="67" width="9" height="25" fill="#D5F5E3"/>
      <rect x="78" y="67" width="9" height="25" fill="#D5F5E3"/>
    </g>
    <!-- Swept-wing Cuban fighter jet with tailfin streaking overhead -->
    <g transform="translate(348,38) rotate(-20)">
      <path d="M-22,14 L-4,14" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <polygon points="0,11 66,8 88,14 66,20 0,17" fill="#365314"/>
      <polygon points="18,10 38,-10 52,10" fill="#1A2E05"/>
      <polygon points="18,18 38,36 52,18" fill="#1A2E05"/>
      <polygon points="0,11 -8,-2 12,11" fill="#1A2E05"/>
    </g>
  </svg>`;
}

function svgKidneyAI() {
  return `<svg viewBox="0 0 460 126" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="460" height="126" rx="8" fill="#CCFBF1"/>
    <!-- Axial Abdominal CT Scan with body ring, spine vertebra & kidneys -->
    <circle cx="96" cy="63" r="51" fill="#0F172A" stroke="#0F766E" stroke-width="6"/>
    <ellipse cx="96" cy="63" rx="40" ry="34" fill="#1E293B" stroke="#94A3B8" stroke-width="2.5"/>
    <!-- White Spine Vertebra at bottom of CT -->
    <circle cx="96" cy="84" r="7" fill="#F8FAFC"/>
    <!-- Left & Right Kidneys -->
    <path d="M76,47 C62,47 60,79 76,79 C84,79 82,67 78,63 C82,59 84,47 76,47 Z" fill="#2DD4BF"/>
    <path d="M116,47 C130,47 132,79 116,79 C108,79 110,67 114,63 C110,59 108,47 116,47 Z" fill="#2DD4BF"/>
    <!-- Large Tumor + Thick Bright Gold AI Reticle -->
    <circle cx="121" cy="57" r="8" fill="#EF4444"/>
    <rect x="106" y="42" width="30" height="30" fill="none" stroke="#FACC15" stroke-width="3.8"/>
    <!-- High-contrast stat card with generous horizontal padding -->
    <rect x="168" y="15" width="276" height="96" rx="8" fill="#0F766E"/>
    <text x="306" y="55" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#FFFFFF">13 / 13 (100%)</text>
    <text x="306" y="84" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="900" fill="#FEF08A">KIDNEY CANCERS FOUND</text>
  </svg>`;
}

const STORIES = [
  {
    kicker: 'MIDDLE EAST · CONFLICT',
    color: '#B91C1C',
    tint: '#FDF2F2',
    title: '3 Tankers Hit Mines in Hormuz',
    sub: "Iran's IRGC says 3 oil tankers caught fire on sea mines; 2 turned back.",
    svg: svgHormuz(),
  },
  {
    kicker: 'AMERICAS · ECONOMY',
    color: '#1D4ED8',
    tint: '#EFF6FF',
    title: 'US Sheds 6,000 Jobs in Nov',
    sub: 'Payrolls miss +86K forecast (-78K cut Sept–Oct); jobless rate at 4.0%.',
    svg: svgUSJobs(),
  },
  {
    kicker: 'TECH & MARKETS · QUANTUM',
    color: '#6D28D9',
    tint: '#F5F3FF',
    title: 'Bitcoin Breaks Below $50K',
    sub: 'BTC hits 2-yr low under $50K, cap <$2T on post-quantum crypto alerts.',
    svg: svgBitcoinQuantum(),
  },
  {
    kicker: 'EAST ASIA · COURTS & LAW',
    color: '#4338CA',
    tint: '#EEF2FF',
    title: 'Seoul Cuts Yoon Term to 23 Yrs',
    sub: "Appeals court trims ex-president's 30-yr sentence in N. Korea drone case.",
    svg: svgSeoulYoon(),
  },
  {
    kicker: 'CARIBBEAN · GEOPOLITICS',
    color: '#15803D',
    tint: '#F0FDF4',
    title: 'Planes Drop Flyers Over Havana',
    sub: 'Aircraft scatter free-vote leaflets; Cuba scrambles jet over airspace breach.',
    svg: svgHavanaLeaflets(),
  },
  {
    kicker: 'EUROPE · SCIENCE & HEALTH',
    color: '#0F766E',
    tint: '#F0FDFA',
    title: 'AI Spots All 13 Kidney Cancers',
    sub: 'Cambridge RADAR catches 100% of tumors in 3,999 dye-free UK CT scans.',
    svg: svgKidneyAI(),
  },
];

const cards = STORIES.map((s, idx) => `
  <div class="card" style="background:${s.tint}">
    <div class="card-head">
      <span class="num" style="background:${s.color}">${idx + 1}</span>
      <span class="kicker" style="color:${s.color}">${s.kicker}</span>
    </div>
    <div class="art">${s.svg}</div>
    <h2>${s.title}</h2>
    <p>${s.sub}</p>
  </div>`).join('');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1024px; height: 1024px; overflow: hidden; background: #EAE4D7; color: #0F172A; font-family: 'Segoe UI', Arial, sans-serif; }
  .page { width: 1024px; height: 1024px; padding: 18px 20px 20px; display: flex; flex-direction: column; justify-content: space-between; }
  .mast { background: #111827; color: #FFFFFF; border: 3px solid #0F172A; border-radius: 10px; padding: 10px 20px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 5px 0 #DC2626; }
  .sub-top { font-size: 15px; font-weight: 900; letter-spacing: 1.8px; color: #FDE047; }
  .mast-title { font-size: 48px; font-weight: 900; line-height: 1.04; color: #FFFFFF; }
  .pill-box { background: #DC2626; color: #FFF; font-weight: 900; font-size: 17px; padding: 8px 14px; border-radius: 6px; text-align: center; line-height: 1.18; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(3, 1fr); gap: 13px 16px; height: 866px; }
  .card { border: 3px solid #111827; border-radius: 10px; padding: 9px 14px 11px; display: flex; flex-direction: column; justify-content: space-between; }
  .card-head { display: flex; align-items: center; gap: 8px; }
  .num { width: 23px; height: 23px; border-radius: 5px; color: #FFF; font-size: 15px; font-weight: 900; display: inline-flex; align-items: center; justify-content: center; }
  .kicker { font-size: 14.5px; font-weight: 900; letter-spacing: 0.7px; }
  .art { height: 126px; width: 100%; margin: 2px 0; border: 2px solid rgba(15,23,42,0.22); border-radius: 8px; overflow: hidden; }
  h2 { font-size: 27.5px; font-weight: 900; line-height: 1.08; color: #0F172A; white-space: nowrap; }
  p { font-size: 19.5px; font-weight: 700; line-height: 1.18; color: #1E293B; }
</style></head><body>
  <div class="page">
    <header class="mast">
      <div>
        <div class="sub-top">ONE DAY · SIX GLOBAL STORIES · WORLD NEWS</div>
        <div class="mast-title">Friday, 4 December 2026</div>
      </div>
      <div class="pill-box">WORLD<br>NEWS</div>
    </header>
    <main class="grid">${cards}</main>
  </div>
</body></html>`;

const tmpHtml = join(DIR, '_render.html').replace(/\\/g, '/');
const outPng = join(DIR, 'entry.png').replace(/\\/g, '/');
writeFileSync(tmpHtml, html, 'utf8');
try {
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1024,1024',
    `--screenshot=${outPng}`,
    `file:///${tmpHtml}`,
  ]);
} finally {
  unlinkSync(tmpHtml);
}
