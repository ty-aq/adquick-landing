/* =====================================================================
 * Highway 101 Billboard Inventory + Analytics datasets.
 * Coordinates are approximate Hwy 101 exit / cross-street locations
 * along the Bay Area corridor (San Jose -> San Francisco).
 * ===================================================================== */

const FORMAT_COLORS = {
  Static:    "#2E79B5",
  Digital:   "#1F8A65",
  Poster:    "#F0A040",
  Furniture: "#7B64B8",
};

const SEGMENTS = {
  SJ:  "San Jose",
  SV:  "Silicon Valley",
  PEN: "Peninsula",
  SFO: "SFO / South SF",
  SF:  "San Francisco",
};

const CATEGORIES = ["AI & Tech","Finance","Pharma","Auto","Retail","B2B SaaS","Available"];

// 25 boards
const BOARDS = [
  { id: 1,  code:"SJ-101-NB-001",  city:"San Jose",      cross:"Story Rd",       lat:37.337, lng:-121.881, seg:"SJ",  dir:"NB", fmt:"Static",    sz:"14x48", adt:195000, imp:3802500,  reach:62, freq:11.8, cpm:4.73,  rate:17990, occ:100, adv:"Databricks", cat:"AI & Tech", img:"https://images.unsplash.com/photo-1567606404787-1f1c4cd2f4b0?w=800&q=80" },
  { id: 2,  code:"SJ-101-SB-002",  city:"San Jose",      cross:"Trimble Rd",     lat:37.380, lng:-121.928, seg:"SJ",  dir:"SB", fmt:"Digital",   sz:"14x48", adt:210000, imp:2835000,  reach:58, freq:9.4,  cpm:12.35, rate:35010, occ:100, adv:"Anthropic",  cat:"AI & Tech", img:"https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=800&q=80" },
  { id: 3,  code:"SC-101-NB-003",  city:"Santa Clara",   cross:"Great America",  lat:37.394, lng:-121.974, seg:"SJ",  dir:"NB", fmt:"Static",    sz:"14x48", adt:225000, imp:4387500,  reach:66, freq:12.8, cpm:5.01,  rate:21980, occ:100, adv:"NVIDIA",     cat:"AI & Tech", img:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80" },
  { id: 4,  code:"SC-101-SB-004",  city:"Santa Clara",   cross:"Montague Expwy", lat:37.389, lng:-121.959, seg:"SJ",  dir:"SB", fmt:"Poster",    sz:"6x12",  adt:218000, imp:2616000,  reach:42, freq:12.0, cpm:2.10,  rate:5490,  occ:85,  adv:"MongoDB",    cat:"B2B SaaS",  img:"https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=800&q=80" },
  { id: 5,  code:"SV-101-NB-005",  city:"Sunnyvale",     cross:"Lawrence Expwy", lat:37.387, lng:-122.000, seg:"SV",  dir:"NB", fmt:"Digital",   sz:"14x48", adt:248000, imp:3348000,  reach:64, freq:10.1, cpm:13.42, rate:44930, occ:100, adv:"OpenAI",     cat:"AI & Tech", img:"https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80" },
  { id: 6,  code:"SV-101-SB-006",  city:"Sunnyvale",     cross:"Mathilda Ave",   lat:37.402, lng:-122.024, seg:"SV",  dir:"SB", fmt:"Static",    sz:"14x48", adt:242000, imp:4719000,  reach:68, freq:13.4, cpm:5.28,  rate:24920, occ:100, adv:"Waymo",      cat:"AI & Tech", img:"https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80" },
  { id: 7,  code:"MV-101-NB-007",  city:"Mountain View", cross:"Shoreline Blvd", lat:37.420, lng:-122.078, seg:"SV",  dir:"NB", fmt:"Static",    sz:"14x48", adt:265000, imp:5167500,  reach:72, freq:13.8, cpm:5.42,  rate:28010, occ:100, adv:"Google",     cat:"AI & Tech", img:"https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=800&q=80" },
  { id: 8,  code:"MV-101-SB-008",  city:"Mountain View", cross:"Rengstorff Ave", lat:37.413, lng:-122.083, seg:"SV",  dir:"SB", fmt:"Digital",   sz:"14x48", adt:258000, imp:3483000,  reach:66, freq:10.2, cpm:12.89, rate:44880, occ:100, adv:"Meta",       cat:"AI & Tech", img:"https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80" },
  { id: 9,  code:"PA-101-NB-009",  city:"Palo Alto",     cross:"San Antonio Rd", lat:37.413, lng:-122.105, seg:"SV",  dir:"NB", fmt:"Static",    sz:"14x48", adt:252000, imp:4914000,  reach:70, freq:13.5, cpm:5.30,  rate:26040, occ:100, adv:"Tesla",      cat:"Auto",      img:"https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80" },
  { id: 10, code:"PA-101-SB-010",  city:"Palo Alto",     cross:"Oregon Expwy",   lat:37.426, lng:-122.121, seg:"SV",  dir:"SB", fmt:"Digital",   sz:"14x48", adt:245000, imp:3307500,  reach:63, freq:10.1, cpm:13.60, rate:44980, occ:100, adv:"Scale AI",   cat:"AI & Tech", img:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" },
  { id: 11, code:"MP-101-NB-011",  city:"Menlo Park",    cross:"Willow Rd",      lat:37.479, lng:-122.169, seg:"PEN", dir:"NB", fmt:"Furniture", sz:"5x11",  adt:238000, imp:2499000,  reach:40, freq:12.0, cpm:2.80,  rate:6990,  occ:90,  adv:"Stripe",     cat:"Finance",   img:"https://images.unsplash.com/photo-1556742400-b5b7c512d1f6?w=800&q=80" },
  { id: 12, code:"RC-101-NB-012",  city:"Redwood City",  cross:"Woodside Rd",    lat:37.499, lng:-122.221, seg:"PEN", dir:"NB", fmt:"Static",    sz:"14x48", adt:226000, imp:4407000,  reach:66, freq:12.8, cpm:4.99,  rate:21990, occ:100, adv:"Snowflake",  cat:"B2B SaaS",  img:"https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80" },
  { id: 13, code:"RC-101-SB-013",  city:"Redwood City",  cross:"Whipple Ave",    lat:37.493, lng:-122.232, seg:"PEN", dir:"SB", fmt:"Digital",   sz:"14x48", adt:230000, imp:3105000,  reach:60, freq:10.0, cpm:12.25, rate:38040, occ:100, adv:"Figma",      cat:"B2B SaaS",  img:"https://images.unsplash.com/photo-1561070791-2526d30994b8?w=800&q=80" },
  { id: 14, code:"SC-101-NB-014",  city:"San Carlos",    cross:"Holly St",       lat:37.510, lng:-122.260, seg:"PEN", dir:"NB", fmt:"Poster",    sz:"6x12",  adt:218000, imp:2616000,  reach:41, freq:12.3, cpm:2.15,  rate:5620,  occ:80,  adv:"Available",  cat:"Available", img:"https://images.unsplash.com/photo-1542621334-a254cf47733d?w=800&q=80" },
  { id: 15, code:"SM-101-NB-015",  city:"San Mateo",     cross:"Hillsdale Blvd", lat:37.541, lng:-122.302, seg:"PEN", dir:"NB", fmt:"Static",    sz:"14x48", adt:235000, imp:4582500,  reach:67, freq:13.2, cpm:5.13,  rate:23510, occ:100, adv:"Salesforce", cat:"B2B SaaS",  img:"https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80" },
  { id: 16, code:"SM-101-SB-016",  city:"San Mateo",     cross:"3rd Ave",        lat:37.566, lng:-122.314, seg:"PEN", dir:"SB", fmt:"Digital",   sz:"14x48", adt:240000, imp:3240000,  reach:62, freq:10.1, cpm:12.65, rate:40980, occ:100, adv:"Notion",     cat:"B2B SaaS",  img:"https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80" },
  { id: 17, code:"BU-101-NB-017",  city:"Burlingame",    cross:"Broadway",       lat:37.589, lng:-122.357, seg:"PEN", dir:"NB", fmt:"Static",    sz:"14x48", adt:228000, imp:4446000,  reach:66, freq:13.0, cpm:5.06,  rate:22500, occ:100, adv:"Plaid",      cat:"Finance",   img:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80" },
  { id: 18, code:"ML-101-NB-018",  city:"Millbrae",      cross:"Millbrae Ave",   lat:37.600, lng:-122.385, seg:"SFO", dir:"NB", fmt:"Furniture", sz:"5x11",  adt:245000, imp:2572500,  reach:41, freq:12.1, cpm:2.92,  rate:7510,  occ:88,  adv:"Rippling",   cat:"B2B SaaS",  img:"https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80" },
  { id: 19, code:"SFO-101-NB-019", city:"SFO Area",      cross:"Airport Blvd",   lat:37.625, lng:-122.405, seg:"SFO", dir:"NB", fmt:"Digital",   sz:"14x48", adt:268000, imp:3618000,  reach:68, freq:10.2, cpm:12.15, rate:43960, occ:100, adv:"Klarna",     cat:"Finance",   img:"https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&q=80" },
  { id: 20, code:"SSF-101-SB-020", city:"South SF",      cross:"Grand Ave",      lat:37.654, lng:-122.408, seg:"SFO", dir:"SB", fmt:"Static",    sz:"14x48", adt:255000, imp:4972500,  reach:70, freq:13.7, cpm:5.22,  rate:25960, occ:100, adv:"Genentech",  cat:"Pharma",    img:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80" },
  { id: 21, code:"SSF-101-NB-021", city:"South SF",      cross:"Oyster Point",   lat:37.666, lng:-122.397, seg:"SFO", dir:"NB", fmt:"Digital",   sz:"14x48", adt:260000, imp:3510000,  reach:65, freq:10.4, cpm:12.82, rate:44990, occ:100, adv:"Luma AI",    cat:"AI & Tech", img:"https://images.unsplash.com/photo-1620712943543-9c8a6f8e1cf6?w=800&q=80" },
  { id: 22, code:"BR-101-NB-022",  city:"Brisbane",      cross:"Bayshore Blvd",  lat:37.681, lng:-122.402, seg:"SF",  dir:"NB", fmt:"Static",    sz:"14x48", adt:220000, imp:4290000,  reach:64, freq:12.9, cpm:4.90,  rate:21020, occ:100, adv:"Cruise",     cat:"Auto",      img:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80" },
  { id: 23, code:"DC-101-NB-023",  city:"Daly City",     cross:"Mission St",     lat:37.706, lng:-122.470, seg:"SF",  dir:"NB", fmt:"Poster",    sz:"6x12",  adt:195000, imp:2340000,  reach:38, freq:11.8, cpm:2.14,  rate:5010,  occ:75,  adv:"Available",  cat:"Available", img:"https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=800&q=80" },
  { id: 24, code:"SF-101-NB-024",  city:"San Francisco", cross:"Cesar Chavez",   lat:37.748, lng:-122.408, seg:"SF",  dir:"NB", fmt:"Digital",   sz:"14x48", adt:185000, imp:2497500,  reach:55, freq:8.7,  cpm:16.01, rate:39980, occ:100, adv:"Perplexity", cat:"AI & Tech", img:"https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=800&q=80" },
  { id: 25, code:"SF-101-SB-025",  city:"San Francisco", cross:"Silver Ave",     lat:37.728, lng:-122.404, seg:"SF",  dir:"SB", fmt:"Static",    sz:"14x48", adt:178000, imp:3471000,  reach:58, freq:11.5, cpm:5.76,  rate:19990, occ:95,  adv:"Anduril",    cat:"AI & Tech", img:"https://images.unsplash.com/photo-1551836022-aadb801c60ee?w=800&q=80" },
];

// 30-day daily impressions (millions), Apr 27 - May 26, 2026
const DAILY_DATES = [
  "4/27","4/28","4/29","4/30","5/1","5/2","5/3",
  "5/4","5/5","5/6","5/7","5/8","5/9","5/10",
  "5/11","5/12","5/13","5/14","5/15","5/16","5/17",
  "5/18","5/19","5/20","5/21","5/22","5/23","5/24",
  "5/25","5/26",
];
const DAILY_IMP = [3.8,5.2,5.4,5.3,5.5,5.6,3.9,3.7,5.3,5.5,5.4,5.6,5.7,4.0,3.8,5.4,5.6,5.5,5.7,5.8,4.1,3.9,5.5,5.7,5.6,5.8,5.9,4.2,4.0,5.6];

// 24-hour traffic share
const HOURLY_LABELS = Array.from({length:24}, (_,i)=>{ const h=i%12||12; return `${h}${i<12?"a":"p"}`; });
const HOURLY_PCT = [2,1,1,1,2,3,6,9,10,8,6,6,6,6,6,7,9,10,8,5,4,3,2,2];

// Day-of-week pattern
const DOW_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const DOW_IMP = [5.4,5.5,5.5,5.6,5.7,4.0,3.8];

// 4-week cumulative reach
const REACH_WEEKS = ["Week 1","Week 2","Week 3","Week 4"];
const REACH_PCT = [42,58,66,72];

// Audience: age + HHI
const AGE_CATS = ["18-24","25-34","35-44","45-54","55-64","65+"];
const AGE_101  = [11,22,20,16,14,17];
const AGE_US   = [13,18,16,16,17,20];

const HHI_CATS = ["<$50K","$50-75K","$75-100K","$100-150K","$150-200K","$200K+"];
const HHI_101  = [12,10,13,22,20,23];
const HHI_US   = [28,16,13,16,11,16];

// Behavioral indexes vs US (100 = parity)
const INDEXES = [
  { label:"Tech Workers",        idx:245 },
  { label:"EV Owners",           idx:218 },
  { label:"Business Travelers",  idx:198 },
  { label:"HHI $150K+",          idx:178 },
  { label:"College Educated",    idx:165 },
  { label:"Adults 25-44",        idx:142 },
  { label:"Fitness Enthusiasts", idx:134 },
  { label:"Streaming Subscribers", idx:128 },
];

// Cross-media CPM benchmark (SF DMA)
const MEDIA_CPM = [
  { m:"101 Static OOH",   v:5.20 },
  { m:"Local Radio",      v:6.80 },
  { m:"Digital Display",  v:8.50 },
  { m:"Social Media",     v:11.20 },
  { m:"101 Digital OOH",  v:12.80 },
  { m:"Local Print",      v:22.00 },
  { m:"Local TV (SF)",    v:28.50 },
  { m:"Streaming / CTV",  v:35.00 },
];

const COMMUTER = [
  { label:"Daily Commuters",     value:58 },
  { label:"Business Travelers",  value:18 },
  { label:"Local Errands",       value:14 },
  { label:"Visitors / Tourists", value:10 },
];
