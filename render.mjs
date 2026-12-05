import { writeFileSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DIR = dirname(fileURLToPath(import.meta.url));
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

function svgUSJobs() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#DBEAFE"/>
    <line x1="16" y1="58" x2="224" y2="58" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="28" y="53" width="38" height="5" rx="1.5" fill="#475569"/>
    <rect x="86" y="14" width="40" height="44" rx="3" fill="#1D4ED8"/>
    <rect x="146" y="32" width="40" height="26" rx="3" fill="#FFFFFF" stroke="#475569" stroke-width="2.8" stroke-dasharray="5,3"/>
    <rect x="146" y="58" width="40" height="11" rx="2" fill="#DC2626"/>
    <polygon points="208,76 196,62 220,62" fill="#DC2626"/>
  </svg>`;
}

function svgBrazilTrade() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#DCFCE7"/>
    <line x1="16" y1="70" x2="224" y2="70" stroke="#0F172A" stroke-width="3.5"/>
    <rect x="26" y="44" width="32" height="26" rx="3" fill="#22C55E"/>
    <rect x="70" y="30" width="32" height="40" rx="3" fill="#16A34A"/>
    <rect x="114" y="14" width="34" height="56" rx="3" fill="#15803D"/>
    <polyline points="40,38 86,24 131,10" fill="none" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>
    <rect x="170" y="22" width="42" height="48" rx="6" fill="#0F172A"/>
    <line x1="170" y1="37" x2="212" y2="37" stroke="#FACC15" stroke-width="3.5"/>
    <line x1="170" y1="53" x2="212" y2="53" stroke="#FACC15" stroke-width="3.5"/>
  </svg>`;
}

function svgShadowFleet() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#E0E7FF"/>
    <rect x="0" y="54" width="240" height="30" fill="#1E3A8A"/>
    <polygon points="18,44 196,44 182,60 28,60" fill="#0F172A"/>
    <rect x="34" y="28" width="24" height="16" rx="2" fill="#334155"/>
    <rect x="68" y="34" width="84" height="10" rx="2" fill="#475569"/>
    <circle cx="136" cy="40" r="22" fill="none" stroke="#DC2626" stroke-width="4.5"/>
    <line x1="136" y1="11" x2="136" y2="23" stroke="#DC2626" stroke-width="4"/>
    <line x1="136" y1="57" x2="136" y2="69" stroke="#DC2626" stroke-width="4"/>
    <line x1="107" y1="40" x2="119" y2="40" stroke="#DC2626" stroke-width="4"/>
    <line x1="153" y1="40" x2="165" y2="40" stroke="#DC2626" stroke-width="4"/>
  </svg>`;
}

function svgHormuz() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#DBEAFE"/>
    <path d="M0,0 L240,0 L240,22 L180,26 L112,16 L0,23 Z" fill="#DFD1B6" stroke="#574A35" stroke-width="2.5"/>
    <rect x="0" y="50" width="240" height="34" fill="#0369A1"/>
    <polygon points="14,45 90,45 82,58 22,58" fill="#0F172A"/>
    <rect x="22" y="35" width="13" height="10" fill="#0F172A"/>
    <circle cx="58" cy="36" r="12" fill="#DC2626"/>
    <circle cx="58" cy="38" r="6" fill="#FDE047"/>
    <polygon points="104,47 172,47 165,58 111,58" fill="#0F172A"/>
    <circle cx="142" cy="38" r="10.5" fill="#DC2626"/>
    <circle cx="142" cy="40" r="5" fill="#FDE047"/>
    <g transform="translate(206,50)">
      <circle cx="0" cy="0" r="11" fill="#0F172A" stroke="#FDE047" stroke-width="2.5"/>
      <line x1="0" y1="-17" x2="0" y2="17" stroke="#0F172A" stroke-width="3.8"/>
      <line x1="-17" y1="0" x2="17" y2="0" stroke="#0F172A" stroke-width="3.8"/>
      <line x1="-12" y1="-12" x2="12" y2="12" stroke="#0F172A" stroke-width="3.8"/>
      <line x1="-12" y1="12" x2="12" y2="-12" stroke="#0F172A" stroke-width="3.8"/>
    </g>
  </svg>`;
}

function svgSudanAid() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#FFEDD5"/>
    <g transform="translate(0,5)">
      <path d="M22,36 L114,36 Q107,66 68,66 Q29,66 22,36 Z" fill="#0284C7" stroke="#0F172A" stroke-width="3"/>
      <line x1="68" y1="11" x2="68" y2="33" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="59" cy="18" rx="6.5" ry="3.8" transform="rotate(-28 59 18)" fill="#D97706"/>
      <ellipse cx="77" cy="18" rx="6.5" ry="3.8" transform="rotate(28 77 18)" fill="#D97706"/>
      <ellipse cx="59" cy="27" rx="6.5" ry="3.8" transform="rotate(-28 59 27)" fill="#D97706"/>
      <ellipse cx="77" cy="27" rx="6.5" ry="3.8" transform="rotate(28 77 27)" fill="#D97706"/>
    </g>
    <rect x="130" y="32" width="94" height="20" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>
    <rect x="134" y="36" width="40" height="12" rx="3" fill="#EA580C"/>
  </svg>`;
}

function svgSeoulYoon() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#EDE9FE"/>
    <g transform="translate(18,11)">
      <polygon points="42,0 84,17 0,17" fill="#1E1B4B"/>
      <rect x="9" y="20" width="9" height="33" fill="#312E81"/>
      <rect x="28" y="20" width="9" height="33" fill="#312E81"/>
      <rect x="47" y="20" width="9" height="33" fill="#312E81"/>
      <rect x="65" y="20" width="9" height="33" fill="#312E81"/>
      <rect x="3" y="54" width="78" height="9" rx="2" fill="#0F172A"/>
    </g>
    <g transform="translate(168,42) rotate(-14)">
      <polygon points="-42,0 38,-4 50,0 38,4 -42,0" fill="#0F172A"/>
      <polygon points="-6,-2 8,-30 20,-2" fill="#4338CA" stroke="#0F172A" stroke-width="2"/>
      <polygon points="-6,2 8,30 20,2" fill="#4338CA" stroke="#0F172A" stroke-width="2"/>
      <polygon points="-36,0 -46,-12 -28,0" fill="#1E1B4B"/>
    </g>
  </svg>`;
}

function svgAustraliaCourt() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#FCE7F3"/>
    <g transform="translate(22,11)">
      <polygon points="0,12 16,0 88,0 88,62 0,62" fill="#FEF08A" stroke="#0F172A" stroke-width="3"/>
      <circle cx="16" cy="13" r="4.5" fill="#FCE7F3" stroke="#0F172A" stroke-width="2.5"/>
      <line x1="26" y1="16" x2="70" y2="50" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="70" y1="16" x2="26" y2="50" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(176,35) rotate(-30)">
      <rect x="-22" y="-12" width="44" height="18" rx="4" fill="#0F172A"/>
      <rect x="-5" y="6" width="10" height="36" rx="3" fill="#78350F"/>
    </g>
    <rect x="150" y="65" width="56" height="8" rx="3" fill="#0F172A"/>
  </svg>`;
}

function svgKidneyAI() {
  return `<svg viewBox="0 0 240 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="84" fill="#CCFBF1"/>
    <circle cx="120" cy="42" r="34" fill="#0F172A" stroke="#0F766E" stroke-width="4.5"/>
    <ellipse cx="120" cy="42" rx="25" ry="20" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
    <circle cx="120" cy="55" r="4.5" fill="#F8FAFC"/>
    <path d="M106,31 C96,31 95,53 106,53 C111,53 109,45 107,42 C109,39 111,31 106,31 Z" fill="#2DD4BF"/>
    <path d="M134,31 C144,31 145,53 134,53 C129,53 131,45 133,42 C131,39 129,31 134,31 Z" fill="#2DD4BF"/>
    <circle cx="138" cy="38" r="6" fill="#EF4444"/>
    <rect x="127" y="27" width="22" height="22" fill="none" stroke="#FACC15" stroke-width="3.5"/>
  </svg>`;
}

const STORIES = [
  {
    kicker: 'NORTH AMERICA · ECONOMY',
    src: 'BLS · US',
    color: '#1E40AF',
    tint: '#EFF6FF',
    statBig: '-6,000',
    statSub: 'NOV JOBS · 4.0%',
    title: 'US Sheds 6,000 Jobs in Nov',
    sub: 'Payrolls miss +86K forecast (Oct +144K); jobless rate 4.0% as 178K exit workforce.',
    svg: svgUSJobs(),
  },
  {
    kicker: 'SOUTH AMERICA · TRADE',
    src: 'REUTERS',
    color: '#166534',
    tint: '#F0FDF4',
    statBig: '$7.7B',
    statSub: 'SURPLUS +33%',
    title: 'Brazil Surplus Up 33% to $7.7B',
    sub: 'Oil exports lift Nov surplus ($78.5B YTD) as Mercosur leaders clash in Montevideo.',
    svg: svgBrazilTrade(),
  },
  {
    kicker: 'EUROPE · SANCTIONS',
    src: 'AP · PARIS',
    color: '#1E3A8A',
    tint: '#EEF2FF',
    statBig: '40 STATES',
    statSub: '600+ TANKERS',
    title: '40 Nations Curb Shadow Fleet',
    sub: 'France & UK host Paris talks; 20+ allies back sea boardings of Russian oil ships.',
    svg: svgShadowFleet(),
  },
  {
    kicker: 'MIDDLE EAST · SHIPPING',
    src: 'AP · UNSC',
    color: '#991B1B',
    tint: '#FEF2F2',
    statBig: '3 SHIPS',
    statSub: '150 HITS IN ’26',
    title: 'Hormuz Mines & Drone Strike',
    sub: 'US CENTCOM sinks mine-laying sea drone; 3 tankers hit as UN cites 150 ship attacks.',
    svg: svgHormuz(),
  },
  {
    kicker: 'AFRICA · HUMANITARIAN',
    src: 'UN · SUDAN',
    color: '#9A3412',
    tint: '#FFF7ED',
    statBig: '19M RISK',
    statSub: '$2.8B AID GAP',
    title: '19M Face Acute Sudan Hunger',
    sub: 'UN Chief flags $2.8B Sudan aid shortfall (<50% funded) as famine indicators mount.',
    svg: svgSudanAid(),
  },
  {
    kicker: 'EAST ASIA · COURTS',
    src: 'REUTERS',
    color: '#3730A3',
    tint: '#F5F3FF',
    statBig: '23 YEARS',
    statSub: 'DOWN FROM 30Y',
    title: 'Seoul Cuts Yoon Term to 23 Yrs',
    sub: "High Court trims ex-president's 30-yr sentence in 2024 North Korea drone case.",
    svg: svgSeoulYoon(),
  },
  {
    kicker: 'OCEANIA · CONSUMER LAW',
    src: 'REUTERS · AUS',
    color: '#831843',
    tint: '#FDF2F8',
    statBig: '12 / 12',
    statSub: 'ACCC RULING',
    title: 'Woolworths Deals Ruled Fake',
    sub: 'Australian Federal Court rules 12 “Prices Dropped” grocery tags misled shoppers.',
    svg: svgAustraliaCourt(),
  },
  {
    kicker: 'HEALTH & AI · UK',
    src: 'CAMBRIDGE',
    color: '#115E59',
    tint: '#F0FDFA',
    statBig: '13 / 13',
    statSub: '3,999 UK SCANS',
    title: 'AI Spots All 13 Kidney Tumors',
    sub: 'Cambridge RADAR catches 100% of confirmed cancers in dye-free screening trial.',
    svg: svgKidneyAI(),
  },
];

const cards = STORIES.map((s, idx) => `
  <div class="card" style="background:${s.tint}">
    <div class="card-head">
      <div class="head-left">
        <span class="num" style="background:${s.color}">${idx + 1}</span>
        <span class="kicker" style="color:${s.color}">${s.kicker}</span>
      </div>
      <span class="src">${s.src}</span>
    </div>
    <div class="art">
      <div class="art-svg">${s.svg}</div>
      <div class="stat-box" style="background:${s.color}">
        <div class="stat-big">${s.statBig}</div>
        <div class="stat-sub">${s.statSub}</div>
      </div>
    </div>
    <h2>${s.title}</h2>
    <p>${s.sub}</p>
  </div>`).join('');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1024px; height: 1024px; overflow: hidden; background: #EAE4D7; color: #0F172A; font-family: 'Segoe UI', Arial, sans-serif; }
  .page { width: 1024px; height: 1024px; padding: 14px 18px 16px; display: flex; flex-direction: column; justify-content: space-between; }
  .mast { background: #111827; color: #FFFFFF; border: 3px solid #0F172A; border-radius: 10px; padding: 12px 20px 13px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 5px 0 #DC2626; height: 98px; }
  .sub-top { font-size: 13.5px; font-weight: 900; letter-spacing: 1.3px; color: #FEF08A; margin-bottom: 3px; line-height: 1.2; }
  .mast-title { font-size: 42px; font-weight: 900; line-height: 1.08; color: #FFFFFF; }
  .pill-box { background: #DC2626; color: #FFF; font-weight: 900; font-size: 15px; padding: 8px 14px; border-radius: 6px; text-align: center; line-height: 1.2; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, 1fr); gap: 11px 14px; height: 882px; }
  .card { border: 3px solid #111827; border-radius: 10px; padding: 7px 12px 8px; display: flex; flex-direction: column; justify-content: space-between; }
  .card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
  .head-left { display: flex; align-items: center; gap: 7px; }
  .num { width: 22px; height: 22px; border-radius: 5px; color: #FFF; font-size: 14px; font-weight: 900; display: inline-flex; align-items: center; justify-content: center; }
  .kicker { font-size: 13.5px; font-weight: 900; letter-spacing: 0.4px; }
  .src { font-size: 12.5px; font-weight: 900; color: #0F172A; }
  .art { height: 86px; width: 100%; border: 2.5px solid #0F172A; border-radius: 7px; overflow: hidden; display: flex; background: #FFF; }
  .art-svg { flex: 1; min-width: 0; height: 100%; }
  .stat-box { width: 186px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4px 8px; border-left: 2.5px solid #0F172A; text-align: center; }
  .stat-big { font-size: 25px; font-weight: 900; color: #FFFFFF; line-height: 1.05; }
  .stat-sub { font-size: 13.5px; font-weight: 900; color: #FEF9C3; line-height: 1.15; margin-top: 3px; letter-spacing: 0.3px; }
  h2 { font-size: 25px; font-weight: 900; line-height: 1.08; color: #0F172A; white-space: nowrap; letter-spacing: -0.3px; }
  p { font-size: 17.2px; font-weight: 700; line-height: 1.16; color: #0F172A; }
</style></head><body>
  <div class="page">
    <header class="mast">
      <div>
        <div class="sub-top">WORLD DAILY SUMMARY · EIGHT STORIES ACROSS SIX CONTINENTS</div>
        <div class="mast-title">Friday, 4 December 2026</div>
      </div>
      <div class="pill-box">GLOBAL<br>EDITION</div>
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
