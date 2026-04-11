import type { Shop } from "@/lib/types";

// 24 hand-picked shops, 3 per region across 8 UK regions.
// Names are plausible but invented; addresses are not real. The blurbs and
// taglines should read as editorial copy — opinionated, specific, and
// actually useful — not auto-generated marketing.
//
// Featured: 6 shops are flagged. Spread across regions.
// Claimed: 8 shops are flagged as having an owner with claim access.
//
// Coordinates are plausible per-city points (close to city centre with a
// small deterministic offset per shop so they don't stack on the map).
// They are not survey-grade and don't correspond to the made-up street
// addresses, but they sit in the right city for map purposes.

const SHOP_COORDS: Record<string, readonly [number, number]> = {
  "shop-001": [51.5418, -0.0581], // London — Hackney
  "shop-002": [51.5142, -0.1311], // London — Soho
  "shop-003": [51.4615, -0.1147], // London — Brixton
  "shop-004": [50.8225, -0.1372], // Brighton
  "shop-005": [51.2802, 1.0789], // Canterbury
  "shop-006": [51.3845, 1.3845], // Margate
  "shop-007": [51.4624, -2.5895], // Bristol — Stokes Croft
  "shop-008": [51.3837, -2.3617], // Bath
  "shop-009": [50.7236, -3.5275], // Exeter
  "shop-010": [52.4751, -1.8845], // Birmingham — Digbeth
  "shop-011": [52.9536, -1.1505], // Nottingham
  "shop-012": [52.6369, -1.1398], // Leicester
  "shop-013": [53.4808, -2.2426], // Manchester
  "shop-014": [53.4084, -2.9916], // Liverpool
  "shop-015": [54.9783, -1.6178], // Newcastle upon Tyne
  "shop-016": [55.9533, -3.1883], // Edinburgh
  "shop-017": [55.8642, -4.2518], // Glasgow
  "shop-018": [57.1497, -2.0943], // Aberdeen
  "shop-019": [51.4816, -3.1791], // Cardiff
  "shop-020": [51.6214, -3.9436], // Swansea
  "shop-021": [52.4153, -4.0829], // Aberystwyth
  "shop-022": [52.6309, 1.2974], // Norwich
  "shop-023": [52.2053, 0.1218], // Cambridge
  "shop-024": [51.5435, 0.6431], // Leigh-on-Sea
};

// Tiny per-shop deterministic jitter so multiple shops in the same city don't
// stack exactly on top of each other. Each city only has one shop here, so
// this is conservative — it's mostly defensive against future additions.
function jitter(id: string): [number, number] {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  const lat = (((h % 41) - 20) / 4000); // ±0.005°
  const lng = ((((h >> 7) % 41) - 20) / 4000);
  return [lat, lng];
}

type ShopSeed = Omit<Shop, "latitude" | "longitude">;

const RAW_SHOPS: ShopSeed[] = [
  // ── London ─────────────────────────────────────────────────────────
  {
    id: "shop-001",
    slug: "foxtrot-records",
    name: "Foxtrot Records",
    region: "london",
    address: {
      line1: "47 Mare Street",
      city: "London",
      postcode: "E8 4RP",
    },
    phone: "020 7254 8821",
    website: "https://foxtrotrecords.example.co.uk",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: "11:00", close: "19:00" },
      { day: "wed", open: "11:00", close: "19:00" },
      { day: "thu", open: "11:00", close: "20:00" },
      { day: "fri", open: "11:00", close: "20:00" },
      { day: "sat", open: "10:00", close: "20:00" },
      { day: "sun", open: "12:00", close: "18:00" },
    ],
    genres: ["jazz", "soul", "hip-hop"],
    vibes: ["coffee", "listening-booths", "in-store-events", "specialist"],
    tagline: "Where Hackney's jazz nerds pay their tithes.",
    blurb:
      "Tucked between a Vietnamese place and a barber off Mare Street, Foxtrot has been the centre of east London's jazz crate-digging gravity since 2017. Three rooms: front room for new arrivals and listening, middle room for the deeper jazz catalogue, back room for soul and a small but careful hip-hop section.\n\nIt's the kind of shop where you'll be told politely but firmly that the Pharoah Sanders pressing you're holding is a 1991 reissue, not the 1976 original you thought you were getting. The owner runs a Sunday afternoon listening session twice a month — local DJs play one record each, no laptops, no Shazam.",
    yearOpened: 2017,
    featured: true,
    claimed: true,
  },
  {
    id: "shop-002",
    slug: "aural-pleasure",
    name: "Aural Pleasure",
    region: "london",
    address: {
      line1: "12a Greek Street",
      line2: "Basement",
      city: "London",
      postcode: "W1D 4DH",
    },
    phone: "020 7437 2210",
    openingHours: [
      { day: "mon", open: "12:00", close: "20:00" },
      { day: "tue", open: "12:00", close: "20:00" },
      { day: "wed", open: "12:00", close: "20:00" },
      { day: "thu", open: "12:00", close: "22:00" },
      { day: "fri", open: "12:00", close: "22:00" },
      { day: "sat", open: "11:00", close: "22:00" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["techno", "house", "electronic", "experimental"],
    vibes: ["specialist", "vinyl-only", "rare-finds"],
    tagline: "An unlikely Soho basement holding the UK's deepest techno archive.",
    blurb:
      "If you don't already know Aural Pleasure exists, you probably aren't ready. The unmarked door beside a Greek deli leads down to a low-ceilinged room lined floor-to-shoulder with techno, house, and the wilder edges of European electronic music going back to the late eighties.\n\nNo CDs. No streaming demos. The proprietor, who'd rather we didn't print his name, has a near-supernatural memory for what's in stock and a near-pathological allergy to anyone who calls it ‘EDM'. Bring cash. Bring patience. Leave with something you've been chasing for years.",
    yearOpened: 1996,
    featured: false,
    claimed: true,
  },
  {
    id: "shop-003",
    slug: "the-last-shop-on-the-left",
    name: "The Last Shop on the Left",
    region: "london",
    address: {
      line1: "318 Coldharbour Lane",
      city: "London",
      postcode: "SW9 8QH",
    },
    phone: "020 7733 0094",
    website: "https://lastshop.example.co.uk",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: null, close: null },
      { day: "wed", open: "12:00", close: "19:00" },
      { day: "thu", open: "12:00", close: "19:00" },
      { day: "fri", open: "12:00", close: "20:00" },
      { day: "sat", open: "11:00", close: "20:00" },
      { day: "sun", open: "12:00", close: "17:00" },
    ],
    genres: ["reggae", "soul", "hip-hop"],
    vibes: ["used-focus", "rare-finds", "specialist"],
    tagline: "Brixton's reggae brain, still ticking after forty years.",
    blurb:
      "Opened in 1984 by a man who sold Trojan bootlegs out of a market stall in the seventies, The Last Shop on the Left is exactly that — the southernmost record shop on Coldharbour Lane and one of the last serious reggae and dub specialists in the country.\n\nIt's small, the lighting is bad, and a quarter of the stock is on hand-labelled white labels nobody else can identify. There's a stool by the counter where regulars come to argue about Studio One pressings. If you're new, ask for a recommendation — you'll get one, properly.",
    yearOpened: 1984,
    featured: false,
    claimed: false,
  },

  // ── Southeast ──────────────────────────────────────────────────────
  {
    id: "shop-004",
    slug: "pier-pressure",
    name: "Pier Pressure",
    region: "southeast",
    address: {
      line1: "9 Sydney Street",
      city: "Brighton",
      postcode: "BN1 4EN",
    },
    phone: "01273 692 014",
    website: "https://pierpressure.example.co.uk",
    openingHours: [
      { day: "mon", open: "10:00", close: "18:00" },
      { day: "tue", open: "10:00", close: "18:00" },
      { day: "wed", open: "10:00", close: "18:00" },
      { day: "thu", open: "10:00", close: "18:00" },
      { day: "fri", open: "10:00", close: "19:00" },
      { day: "sat", open: "10:00", close: "19:00" },
      { day: "sun", open: "11:00", close: "17:00" },
    ],
    genres: ["indie", "punk", "rock"],
    vibes: ["new-focus", "in-store-events", "beginner-friendly"],
    tagline: "Brighton's loud, friendly heart for a Saturday afternoon.",
    blurb:
      "Pier Pressure has always been louder and friendlier than it strictly needs to be. The North Laine has had a record shop on this site since the late nineties, but the current owners took over in 2019 and pushed it harder into new releases, in-store sets, and a relentless schedule of small-band signings.\n\nThe stock leans indie and punk with a healthy rock back-room. It's a good first record-shop visit — staff will happily talk you through what's worth the £20, and the listening station works.",
    yearOpened: 1998,
    featured: true,
    claimed: true,
  },
  {
    id: "shop-005",
    slug: "cathedral-sounds",
    name: "Cathedral Sounds",
    region: "southeast",
    address: {
      line1: "22 Palace Street",
      city: "Canterbury",
      postcode: "CT1 2DZ",
    },
    phone: "01227 459 802",
    openingHours: [
      { day: "mon", open: "10:00", close: "17:00" },
      { day: "tue", open: "10:00", close: "17:00" },
      { day: "wed", open: "10:00", close: "17:00" },
      { day: "thu", open: "10:00", close: "17:00" },
      { day: "fri", open: "10:00", close: "17:30" },
      { day: "sat", open: "10:00", close: "17:30" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["folk", "classical", "jazz"],
    vibes: ["used-focus", "rare-finds"],
    tagline: "A Canterbury secondhand shop that quietly knows what it has.",
    blurb:
      "Cathedral Sounds occupies a crooked building five minutes from the cathedral, and most of the stock is secondhand: folk that the owner has been buying out of estates around Kent for thirty years, classical that punches well above the price stickers, and a small but considered jazz section.\n\nDon't expect a recommendation engine. The owner reads, mostly, and looks up when you come in. But the prices are honest and the condition grading is unusually accurate for a non-specialist shop.",
    yearOpened: 1991,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-006",
    slug: "salt-and-stone-records",
    name: "Salt & Stone Records",
    region: "southeast",
    address: {
      line1: "8 Marine Drive",
      city: "Margate",
      postcode: "CT9 1DH",
    },
    website: "https://saltandstone.example.co.uk",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: null, close: null },
      { day: "wed", open: "11:00", close: "18:00" },
      { day: "thu", open: "11:00", close: "18:00" },
      { day: "fri", open: "11:00", close: "20:00" },
      { day: "sat", open: "10:00", close: "20:00" },
      { day: "sun", open: "11:00", close: "17:00" },
    ],
    genres: ["electronic", "experimental", "techno"],
    vibes: ["new-focus", "specialist", "in-store-events"],
    tagline: "Margate's youngest record shop, and the one with the strangest stock.",
    blurb:
      "Salt & Stone opened in 2023 in a former chip shop on the seafront. It's small and stocked with intent — a lot of UK and European electronic, experimental, and techno on small labels you won't find at the big chains.\n\nThe owners run a Friday night session in the back room with rotating local artists, and they're not precious about playing customers things they think they ought to be hearing. Worth the train from Victoria.",
    yearOpened: 2023,
    featured: false,
    claimed: false,
  },

  // ── Southwest ──────────────────────────────────────────────────────
  {
    id: "shop-007",
    slug: "three-stylus",
    name: "Three Stylus",
    region: "southwest",
    address: {
      line1: "44 Stokes Croft",
      line2: "Basement floor",
      city: "Bristol",
      postcode: "BS1 3QP",
    },
    phone: "0117 944 2289",
    website: "https://threestylus.example.co.uk",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: "11:00", close: "19:00" },
      { day: "wed", open: "11:00", close: "19:00" },
      { day: "thu", open: "11:00", close: "20:00" },
      { day: "fri", open: "11:00", close: "20:00" },
      { day: "sat", open: "10:00", close: "20:00" },
      { day: "sun", open: "12:00", close: "17:00" },
    ],
    genres: ["jazz", "soul", "electronic"],
    vibes: ["specialist", "listening-booths", "rare-finds"],
    tagline: "A Bristol basement run by three guys who argue about jazz like it's a contact sport.",
    blurb:
      "Three Stylus is run by Owen, Jacob, and Niamh — they all worked at Idle Hands before splitting off in 2020 to open something more jazz-leaning. The basement on Stokes Croft holds about 4,000 records, leaning heavily on 1960s-90s jazz, modern soul reissues, and a surprisingly deep electronic section because Niamh insists.\n\nTwo proper listening booths. The arguments behind the counter are genuine. Don't ask which of them is right.",
    yearOpened: 2020,
    featured: true,
    claimed: true,
  },
  {
    id: "shop-008",
    slug: "the-spire-and-vinyl",
    name: "The Spire & Vinyl",
    region: "southwest",
    address: {
      line1: "5 Margaret's Buildings",
      city: "Bath",
      postcode: "BA1 2LP",
    },
    phone: "01225 461 779",
    openingHours: [
      { day: "mon", open: "10:00", close: "17:30" },
      { day: "tue", open: "10:00", close: "17:30" },
      { day: "wed", open: "10:00", close: "17:30" },
      { day: "thu", open: "10:00", close: "17:30" },
      { day: "fri", open: "10:00", close: "17:30" },
      { day: "sat", open: "10:00", close: "18:00" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["classical", "jazz", "folk"],
    vibes: ["new-focus", "specialist", "cds-too"],
    tagline: "Bath's classical specialist, and not embarrassed about its CD wall.",
    blurb:
      "The Spire & Vinyl has the kind of polite Bath frontage that hides a serious classical room — labels you only see in continental specialist shops, a knowledgeable owner who used to play second violin for a regional orchestra, and a CD section that takes up almost as much space as the vinyl.\n\nIt's quiet, well-lit, and serious without being snobby. Folk and jazz get smaller corners. If you need something specific from Hyperion or BIS that no one else stocks, ring ahead.",
    yearOpened: 2008,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-009",
    slug: "west-country-wax",
    name: "West Country Wax",
    region: "southwest",
    address: {
      line1: "31 Fore Street",
      city: "Exeter",
      postcode: "EX4 3AT",
    },
    phone: "01392 211 884",
    openingHours: [
      { day: "mon", open: "10:00", close: "18:00" },
      { day: "tue", open: "10:00", close: "18:00" },
      { day: "wed", open: "10:00", close: "18:00" },
      { day: "thu", open: "10:00", close: "18:00" },
      { day: "fri", open: "10:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:00" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["rock", "indie", "folk", "soul"],
    vibes: ["used-focus", "beginner-friendly", "cds-too"],
    tagline: "A generalist done well.",
    blurb:
      "West Country Wax is unfussy and exactly the kind of shop a city the size of Exeter ought to have. Mostly secondhand, mostly priced fairly, mostly across the board — rock, indie, folk, soul, a wall of secondhand CDs, and a small £1 bin that's worth a flick.\n\nNothing showy. Friendly staff who'll happily steer you towards whatever fits your tastes if you ask. Closed Sundays so the owner can go walking on Dartmoor.",
    yearOpened: 2003,
    featured: false,
    claimed: false,
  },

  // ── Midlands ───────────────────────────────────────────────────────
  {
    id: "shop-010",
    slug: "vinyl-dispatch",
    name: "Vinyl Dispatch",
    region: "midlands",
    address: {
      line1: "118 Digbeth High Street",
      city: "Birmingham",
      postcode: "B12 0XB",
    },
    phone: "0121 766 4520",
    website: "https://vinyldispatch.example.co.uk",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: "11:00", close: "18:00" },
      { day: "wed", open: "11:00", close: "18:00" },
      { day: "thu", open: "11:00", close: "19:00" },
      { day: "fri", open: "11:00", close: "19:00" },
      { day: "sat", open: "10:00", close: "19:00" },
      { day: "sun", open: "12:00", close: "17:00" },
    ],
    genres: ["hip-hop", "soul", "electronic", "reggae"],
    vibes: ["specialist", "cds-too", "in-store-events"],
    tagline: "The only place in Birmingham where the CD section still matters.",
    blurb:
      "Vinyl Dispatch makes a point of refusing to apologise for its CD wall — a serious chunk of the shop is given over to hip-hop CDs from the late nineties and early 2000s that were never reissued on vinyl and aren't on any streaming service. That alone makes it essential for anyone working in that area.\n\nThe vinyl side is strong on UK and US hip-hop, modern soul, and a healthy dub/reggae corner. In-store sets every other Saturday with whichever DJ the owners are currently obsessed with.",
    yearOpened: 2014,
    featured: true,
    claimed: true,
  },
  {
    id: "shop-011",
    slug: "lace-market-records",
    name: "Lace Market Records",
    region: "midlands",
    address: {
      line1: "8 St Mary's Gate",
      city: "Nottingham",
      postcode: "NG1 1QA",
    },
    phone: "0115 988 6651",
    openingHours: [
      { day: "mon", open: "11:00", close: "18:00" },
      { day: "tue", open: "11:00", close: "18:00" },
      { day: "wed", open: "11:00", close: "18:00" },
      { day: "thu", open: "11:00", close: "18:00" },
      { day: "fri", open: "11:00", close: "19:00" },
      { day: "sat", open: "10:00", close: "19:00" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["indie", "electronic", "rock"],
    vibes: ["new-focus", "beginner-friendly"],
    tagline: "Nottingham's everyday shop. Reliable, never showy.",
    blurb:
      "Lace Market is the kind of shop you visit once a month and always leave with one record you didn't know you wanted. The selection skews towards new indie and electronic, with a small but well-kept rock back catalogue.\n\nNo gimmicks, no in-store theatre, no rare-record gatekeeping. Just an honest, well-edited inventory and staff who know who you are by the third visit.",
    yearOpened: 2010,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-012",
    slug: "king-power-vinyl",
    name: "King Power Vinyl",
    region: "midlands",
    address: {
      line1: "55 Belvoir Street",
      city: "Leicester",
      postcode: "LE1 6QH",
    },
    website: "https://kingpowervinyl.example.co.uk",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: "12:00", close: "18:00" },
      { day: "wed", open: "12:00", close: "18:00" },
      { day: "thu", open: "12:00", close: "20:00" },
      { day: "fri", open: "12:00", close: "20:00" },
      { day: "sat", open: "11:00", close: "20:00" },
      { day: "sun", open: "12:00", close: "17:00" },
    ],
    genres: ["techno", "house", "indie", "rock"],
    vibes: ["new-focus", "in-store-events", "beginner-friendly"],
    tagline: "Leicester's newest, scrappiest, most ambitious record shop.",
    blurb:
      "Opened in 2024 by two friends who used to run a Sunday morning vinyl market in the city, King Power Vinyl is small, bright, and trying very hard. The mix is broad — new releases across techno, house, indie and rock — and they're already booking guest sessions on Thursday evenings.\n\nIt won't be everyone's first stop in Leicester yet, but it's the one to watch.",
    yearOpened: 2024,
    featured: false,
    claimed: false,
  },

  // ── North ──────────────────────────────────────────────────────────
  {
    id: "shop-013",
    slug: "northern-soul-trader",
    name: "Northern Soul Trader",
    region: "north",
    address: {
      line1: "12 Tib Lane",
      city: "Manchester",
      postcode: "M2 4JA",
    },
    phone: "0161 832 0918",
    website: "https://northernsoultrader.example.co.uk",
    openingHours: [
      { day: "mon", open: "11:00", close: "18:00" },
      { day: "tue", open: "11:00", close: "18:00" },
      { day: "wed", open: "11:00", close: "18:00" },
      { day: "thu", open: "11:00", close: "18:00" },
      { day: "fri", open: "11:00", close: "19:00" },
      { day: "sat", open: "10:00", close: "19:00" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["soul", "jazz"],
    vibes: ["specialist", "rare-finds", "vinyl-only"],
    tagline: "The Northern Soul archive that takes its job seriously.",
    blurb:
      "Northern Soul Trader is Manchester's most specialised soul shop and probably the best stocked in the country for original Northern Soul 7-inches. The owner has been at it since 1989 and the shop runs on a card-index system that he refuses to digitise.\n\nIf you know what you're looking for, ask. If you don't, browse the wall — the prices are clearly marked and the condition is honestly graded. There is no jazz reissue rack. There never will be.",
    yearOpened: 1989,
    featured: true,
    claimed: true,
  },
  {
    id: "shop-014",
    slug: "mersey-beats",
    name: "Mersey Beats",
    region: "north",
    address: {
      line1: "26 Bold Street",
      city: "Liverpool",
      postcode: "L1 4DS",
    },
    phone: "0151 709 4421",
    openingHours: [
      { day: "mon", open: "10:00", close: "18:00" },
      { day: "tue", open: "10:00", close: "18:00" },
      { day: "wed", open: "10:00", close: "18:00" },
      { day: "thu", open: "10:00", close: "18:00" },
      { day: "fri", open: "10:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:00" },
      { day: "sun", open: "11:00", close: "17:00" },
    ],
    genres: ["rock", "indie", "soul"],
    vibes: ["used-focus", "beginner-friendly", "vinyl-only"],
    tagline: "Yes, there's a Beatles wall. Get over it.",
    blurb:
      "Mersey Beats has the Beatles wall every Liverpool shop is contractually obliged to maintain, but the rest of the shop is the reason to go: a deep secondhand rock and indie selection, a strong Merseybeat-era catalogue that goes way beyond the obvious, and a small but smart soul corner.\n\nThe owner is a former music journalist and will tell you exactly which pressing is which without making you feel bad about not knowing. Vinyl only — they're proud of it.",
    yearOpened: 1995,
    featured: false,
    claimed: true,
  },
  {
    id: "shop-015",
    slug: "tyne-tone",
    name: "Tyne Tone",
    region: "north",
    address: {
      line1: "7 High Bridge",
      city: "Newcastle upon Tyne",
      postcode: "NE1 1EW",
    },
    phone: "0191 232 6604",
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: "12:00", close: "20:00" },
      { day: "wed", open: "12:00", close: "20:00" },
      { day: "thu", open: "12:00", close: "22:00" },
      { day: "fri", open: "12:00", close: "22:00" },
      { day: "sat", open: "11:00", close: "22:00" },
      { day: "sun", open: "12:00", close: "18:00" },
    ],
    genres: ["techno", "house", "electronic"],
    vibes: ["new-focus", "specialist", "in-store-events"],
    tagline: "Newcastle's late-opening dance shop and quiet pre-club hub.",
    blurb:
      "Tyne Tone keeps weird hours on purpose — open till ten on Thursdays and Fridays so people can pick up a record on the way to wherever they're going next. The stock is almost entirely techno, house, and the more dance-floor end of electronic, mostly new and mostly 12-inches.\n\nFriday early-evening listening sessions are an institution. Free, busy, and an excellent place to find out what people are actually playing in the city.",
    yearOpened: 2016,
    featured: false,
    claimed: false,
  },

  // ── Scotland ───────────────────────────────────────────────────────
  {
    id: "shop-016",
    slug: "auld-reekie-records",
    name: "Auld Reekie Records",
    region: "scotland",
    address: {
      line1: "16 St Mary's Street",
      city: "Edinburgh",
      postcode: "EH1 1SU",
    },
    phone: "0131 558 9028",
    website: "https://auldreekierecords.example.co.uk",
    openingHours: [
      { day: "mon", open: "11:00", close: "18:00" },
      { day: "tue", open: "11:00", close: "18:00" },
      { day: "wed", open: "11:00", close: "18:00" },
      { day: "thu", open: "11:00", close: "19:00" },
      { day: "fri", open: "11:00", close: "19:00" },
      { day: "sat", open: "10:00", close: "19:00" },
      { day: "sun", open: "12:00", close: "17:00" },
    ],
    genres: ["jazz", "soul", "folk"],
    vibes: ["specialist", "rare-finds", "listening-booths"],
    tagline: "Edinburgh's answer to the question 'where did rare groove go?'",
    blurb:
      "Auld Reekie has been on St Mary's Street since 1992, and it's the place every visiting jazz crate-digger goes first. The strength is rare groove, modal jazz, and the kind of mid-'70s spiritual jazz reissues that are easier to find here than anywhere else north of London.\n\nThere's also a thoughtful folk section, mostly traditional Scottish material the owner sources from estates around the Borders. Three listening booths, all of them with working stylii, all of them with someone in them most Saturdays.",
    yearOpened: 1992,
    featured: true,
    claimed: true,
  },
  {
    id: "shop-017",
    slug: "sub-sub",
    name: "Sub Sub",
    region: "scotland",
    address: {
      line1: "211 Sauchiehall Street",
      line2: "Lower ground",
      city: "Glasgow",
      postcode: "G2 3EX",
    },
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: null, close: null },
      { day: "wed", open: "13:00", close: "20:00" },
      { day: "thu", open: "13:00", close: "20:00" },
      { day: "fri", open: "13:00", close: "21:00" },
      { day: "sat", open: "12:00", close: "21:00" },
      { day: "sun", open: "13:00", close: "18:00" },
    ],
    genres: ["techno", "house", "electronic", "experimental"],
    vibes: ["specialist", "vinyl-only", "rare-finds"],
    tagline: "Small, cramped, and essential.",
    blurb:
      "Sub Sub is in a basement under a Sauchiehall Street kebab shop. It's about the size of a small bedroom. There are no listening stations because there isn't room. There's also no register — the owner takes payment on a phone reader from a milk crate behind the counter.\n\nWhat there is: about 1,500 of the most carefully chosen records in Scotland, almost all dance music, almost all twelves, almost all pressings you won't find at the bigger Glasgow shops. Worth every awkward squeeze.",
    yearOpened: 2018,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-018",
    slug: "north-sea-sound",
    name: "North Sea Sound",
    region: "scotland",
    address: {
      line1: "44 Belmont Street",
      city: "Aberdeen",
      postcode: "AB10 1JS",
    },
    phone: "01224 638 991",
    openingHours: [
      { day: "mon", open: "10:00", close: "17:30" },
      { day: "tue", open: "10:00", close: "17:30" },
      { day: "wed", open: "10:00", close: "17:30" },
      { day: "thu", open: "10:00", close: "17:30" },
      { day: "fri", open: "10:00", close: "17:30" },
      { day: "sat", open: "10:00", close: "17:30" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["folk", "classical", "rock"],
    vibes: ["used-focus", "beginner-friendly", "cds-too"],
    tagline: "The granite city's quiet record shop, full of Scottish folk.",
    blurb:
      "North Sea Sound is unobtrusive in the way Aberdeen rewards. A small frontage on Belmont Street, mostly secondhand, with a remarkable Scottish and Celtic folk section the owner has been building for decades.\n\nThere's a respectable classical room and a wall of secondhand rock that turns over reliably. If you're chasing a specific traditional Scottish pressing, this is the shop in the country most likely to have it sitting in a brown sleeve waiting.",
    yearOpened: 1999,
    featured: false,
    claimed: false,
  },

  // ── Wales ──────────────────────────────────────────────────────────
  {
    id: "shop-019",
    slug: "crwth-and-vinyl",
    name: "Crwth & Vinyl",
    region: "wales",
    address: {
      line1: "8 Castle Arcade",
      city: "Cardiff",
      postcode: "CF10 1BU",
    },
    phone: "029 2034 4810",
    website: "https://crwthandvinyl.example.co.uk",
    openingHours: [
      { day: "mon", open: "10:00", close: "18:00" },
      { day: "tue", open: "10:00", close: "18:00" },
      { day: "wed", open: "10:00", close: "18:00" },
      { day: "thu", open: "10:00", close: "18:00" },
      { day: "fri", open: "10:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:30" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["folk", "indie", "rock"],
    vibes: ["beginner-friendly", "in-store-events", "new-focus"],
    tagline: "Cardiff's friendliest first-record shop, with a serious Welsh-language wall.",
    blurb:
      "Crwth & Vinyl, named for the bowed Welsh stringed instrument, has been in the Castle Arcade for ten years and is the easiest record shop in Cardiff to walk into and buy something on a whim. The staff are warm, the prices are honest, and the in-store events programme is the best of any Welsh shop.\n\nThe stock leans broadly indie and rock, but the Welsh-language section in the back room — folk, indie, traditional, Welsh-language hip-hop — is something most other UK shops can only dream of curating.",
    yearOpened: 2014,
    featured: false,
    claimed: true,
  },
  {
    id: "shop-020",
    slug: "mumbles-music",
    name: "Mumbles Music",
    region: "wales",
    address: {
      line1: "14 Mumbles Road",
      city: "Swansea",
      postcode: "SA3 4DD",
    },
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: "11:00", close: "17:30" },
      { day: "wed", open: "11:00", close: "17:30" },
      { day: "thu", open: "11:00", close: "18:00" },
      { day: "fri", open: "11:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:00" },
      { day: "sun", open: "11:00", close: "16:00" },
    ],
    genres: ["indie", "rock", "folk"],
    vibes: ["coffee", "new-focus", "beginner-friendly"],
    tagline: "Swansea's small new shop with the best espresso on the bay.",
    blurb:
      "Mumbles Music opened in 2022 in a former bookshop on the Mumbles seafront. It's small and light and shares the space with a one-machine espresso bar, which sounds gimmicky and absolutely is not.\n\nThe selection is mostly new indie, rock, and folk, with some careful Welsh artists pushed up the front. It's the kind of shop locals walk into for a coffee and walk out of with one record, which is exactly what you want a small-town record shop to do.",
    yearOpened: 2022,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-021",
    slug: "cantref-records",
    name: "Cantref Records",
    region: "wales",
    address: {
      line1: "3 Pier Street",
      city: "Aberystwyth",
      postcode: "SY23 2LJ",
    },
    phone: "01970 615 442",
    openingHours: [
      { day: "mon", open: "11:00", close: "17:00" },
      { day: "tue", open: "11:00", close: "17:00" },
      { day: "wed", open: "11:00", close: "17:00" },
      { day: "thu", open: "11:00", close: "17:00" },
      { day: "fri", open: "11:00", close: "17:30" },
      { day: "sat", open: "11:00", close: "17:30" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["folk", "experimental", "indie", "punk"],
    vibes: ["used-focus", "specialist", "rare-finds"],
    tagline: "An Aberystwyth student-town shop with more in it than it ought to.",
    blurb:
      "Cantref is the kind of shop a university town deserves — small, eclectic, mostly secondhand, and willing to stock the kind of things students will actually carry home. The owner used to teach Celtic studies and his Welsh folk section is unusually good, but the wider stock runs from experimental and free improv to American punk imports.\n\nIt's unlikely to be the only stop on a record-hunting trip, but if you're passing through mid-Wales it's the one to plan around.",
    yearOpened: 2007,
    featured: false,
    claimed: false,
  },

  // ── East ───────────────────────────────────────────────────────────
  {
    id: "shop-022",
    slug: "anglian-audio",
    name: "Anglian Audio",
    region: "east",
    address: {
      line1: "27 St Benedicts Street",
      city: "Norwich",
      postcode: "NR2 4PE",
    },
    phone: "01603 622 184",
    website: "https://anglianaudio.example.co.uk",
    openingHours: [
      { day: "mon", open: "10:00", close: "18:00" },
      { day: "tue", open: "10:00", close: "18:00" },
      { day: "wed", open: "10:00", close: "18:00" },
      { day: "thu", open: "10:00", close: "18:00" },
      { day: "fri", open: "10:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:30" },
      { day: "sun", open: "11:00", close: "16:00" },
    ],
    genres: ["jazz", "soul", "classical", "folk"],
    vibes: ["new-focus", "cds-too", "in-store-events"],
    tagline: "Norwich's grown-up record shop. The CD wall is part of the point.",
    blurb:
      "Anglian Audio has been on St Benedicts Street since 2005 and it's the kind of shop the rest of the country would have if everywhere had Norwich's quiet good taste. The selection is broad — jazz, soul, classical, folk — and the CD wall is intentional and well-stocked.\n\nThe owners run a Sunday afternoon listening session focused on a different label or artist each month. It's the most reliably interesting record shop east of Cambridge.",
    yearOpened: 2005,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-023",
    slug: "trinity-vinyl",
    name: "Trinity Vinyl",
    region: "east",
    address: {
      line1: "11 Trinity Street",
      city: "Cambridge",
      postcode: "CB2 1TQ",
    },
    phone: "01223 354 219",
    openingHours: [
      { day: "mon", open: "10:00", close: "17:30" },
      { day: "tue", open: "10:00", close: "17:30" },
      { day: "wed", open: "10:00", close: "17:30" },
      { day: "thu", open: "10:00", close: "17:30" },
      { day: "fri", open: "10:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:00" },
      { day: "sun", open: null, close: null },
    ],
    genres: ["classical", "experimental", "jazz"],
    vibes: ["specialist", "cds-too", "rare-finds"],
    tagline: "An academic record shop, in the best sense.",
    blurb:
      "Trinity Vinyl sits opposite Trinity College and serves the kind of customer who knows what edition they want. Classical first, experimental and free improvisation second, jazz third — and the CD section is just as serious as the vinyl, particularly for contemporary classical and ECM-style jazz.\n\nIt's not a casual browse. It's a planned visit. Bring your wishlist.",
    yearOpened: 1996,
    featured: false,
    claimed: false,
  },
  {
    id: "shop-024",
    slug: "estuary-echoes",
    name: "Estuary Echoes",
    region: "east",
    address: {
      line1: "4 Broadway",
      city: "Leigh-on-Sea",
      postcode: "SS9 1AW",
    },
    openingHours: [
      { day: "mon", open: null, close: null },
      { day: "tue", open: null, close: null },
      { day: "wed", open: "11:00", close: "17:30" },
      { day: "thu", open: "11:00", close: "17:30" },
      { day: "fri", open: "11:00", close: "18:00" },
      { day: "sat", open: "10:00", close: "18:00" },
      { day: "sun", open: "11:00", close: "16:00" },
    ],
    genres: ["indie", "electronic", "rock"],
    vibes: ["new-focus", "beginner-friendly", "coffee"],
    tagline: "A new shop on the Essex estuary, finding its feet.",
    blurb:
      "Estuary Echoes opened in 2024 on Leigh-on-Sea's Broadway and is small, bright, and clearly run by people who care. The selection is mostly new indie, electronic, and rock, with a small £5 bin near the door and a single counter coffee machine.\n\nIt's not the deepest shop in the country and it's not pretending to be. It's the local shop a coastal town like Leigh deserves, and worth stopping for if you're heading out to Southend.",
    yearOpened: 2024,
    featured: false,
    claimed: false,
  },
];

export const SHOPS: Shop[] = RAW_SHOPS.map((s) => {
  const base = SHOP_COORDS[s.id];
  const [dLat, dLng] = jitter(s.id);
  return {
    ...s,
    latitude: base[0] + dLat,
    longitude: base[1] + dLng,
  };
});
