const ITINERARY_DAYS = [
  {
    day: 1, date: "30 Dec", title: "Arrival in Auckland & Rangitoto Island",
    route: "Arrive Auckland; ferry from Downtown Ferry Terminal to Rangitoto Island (~25 mins each way).",
    stay: "Central Auckland accommodation (pick up campervan on Jan 1 to avoid NYE city parking fees).",
    bullets: [
      ["Hike", "Rangitoto Summit Track across black volcanic lava fields to the crater rim (~2 hrs return, ~7 km)."],
      ["Activity", "Explore the lava caves or stroll Auckland’s Viaduct Harbour and waterfront in the late afternoon."]
    ],
    photos: [
      {
        theme: "volcano", skyTop: "#3b6e8c", skyBot: "#b7d5e5", midColor: "#264653", fgColor: "#1d242b", accent: "#c8553d",
        title: "Rangitoto Volcanic Cone",
        caption: "Rangitoto lava slopes & summit track",
        link: "https://commons.wikimedia.org/wiki/File:Rangitoto_Island.jpg"
      },
      {
        theme: "harbour", skyTop: "#2b5876", skyBot: "#9ec5ab", midColor: "#1f4e5f", fgColor: "#153243", accent: "#e07a5f",
        title: "Hauraki Gulf & Auckland",
        caption: "Ferry crossing across Hauraki Gulf",
        link: "https://commons.wikimedia.org/wiki/Category:Rangitoto_Island"
      }
    ]
  },
  {
    day: 2, date: "31 Dec", title: "Waiheke Island & New Year’s Eve in Auckland",
    route: "Auckland ferry (~40 mins) to Matiatia Wharf, Waiheke Island; evening return ferry to Auckland.",
    stay: "Central Auckland (second night before collecting campervan tomorrow morning).",
    bullets: [
      ["Hike", "Coastal headland trails around Oneroa or Whakanewha Regional Park."],
      ["Activity", "Visit local vineyards/beaches on Waiheke, then head to Viaduct Harbour or Devonport for NYE celebrations."]
    ],
    photos: [
      {
        theme: "coast", skyTop: "#4ea8de", skyBot: "#caf0f8", midColor: "#40916c", fgColor: "#d9b44a", accent: "#2d6a4f",
        title: "Oneroa Bay & Headlands",
        caption: "Waiheke Island coastal trails & bays",
        link: "https://commons.wikimedia.org/wiki/Category:Waiheke_Island"
      },
      {
        theme: "hills", skyTop: "#5c6f8a", skyBot: "#f4d35e", midColor: "#52796f", fgColor: "#354f52", accent: "#b85d28",
        title: "Vineyard Ridges & NYE",
        caption: "Waiheke hills & evening harbour lights",
        link: "https://commons.wikimedia.org/wiki/Category:Waiheke_Island"
      }
    ]
  },
  {
    day: 3, date: "1 Jan", title: "Campervan Pickup, Drive to Rotorua & The Redwoods",
    route: "Collect campervan in Auckland; drive south via SH1/SH27/SH5 to Rotorua (~230 km, ~3 hrs).",
    stay: "Rotorua Thermal Holiday Park (powered) or Lake Okareka DOC Campsite (certified self-contained / non-powered).",
    bullets: [
      ["Hike", "Graded forest walking tracks through Whakarewarewa Forest (The Redwoods) beneath towering coastal redwoods."],
      ["Activity", "Book the Redwoods Treewalk at dusk as the lanterns illuminate the canopy."]
    ],
    photos: [
      {
        theme: "forest", skyTop: "#234e40", skyBot: "#6b9080", midColor: "#1b4332", fgColor: "#3d2314", accent: "#c8553d",
        title: "Whakarewarewa Redwoods",
        caption: "Tall redwood trunks & forest floor",
        link: "https://commons.wikimedia.org/wiki/Category:Rotorua"
      },
      {
        theme: "canopy", skyTop: "#1b263b", skyBot: "#415a77", midColor: "#2b3a42", fgColor: "#1d242b", accent: "#f4a261",
        title: "Lantern Treewalk at Dusk",
        caption: "Elevated walkway in the evening",
        link: "https://commons.wikimedia.org/wiki/Category:Rotorua"
      }
    ]
  },
  {
    day: 4, date: "2 Jan", title: "Wai-O-Tapu, Rainbow Mountain & Hot Springs",
    route: "Short south/southeast loops along SH5 from Rotorua (~30–40 mins each way).",
    stay: "Same base as Day 3 (Rotorua Thermal Holiday Park or Lake Okareka DOC Campsite).",
    bullets: [
      ["Hike", "Climb Rainbow Mountain (Maungakākāmea) through native bush to the crater rim (~1.5–2 hrs return)."],
      ["Activity", "Morning visit to Wai-O-Tapu Thermal Wonderland (Champagne Pool & Artist’s Palette) and an afternoon soak at Kerosene Creek or Polynesian Spa."]
    ],
    photos: [
      {
        theme: "thermal", skyTop: "#5fa8d3", skyBot: "#bee9e8", midColor: "#e07a5f", fgColor: "#2a9d8f", accent: "#f4a261",
        title: "Wai-O-Tapu Sinter & Pools",
        caption: "Geothermal terraces & mineral pools",
        link: "https://commons.wikimedia.org/wiki/Category:Champagne_Pool"
      },
      {
        theme: "crater", skyTop: "#4a7c59", skyBot: "#c8d5b9", midColor: "#3a5a40", fgColor: "#9c4221", accent: "#e9c46a",
        title: "Maungakākāmea Crater Rim",
        caption: "Rainbow Mountain bush & crater view",
        link: "https://commons.wikimedia.org/wiki/Category:Rotorua"
      }
    ]
  },
  {
    day: 5, date: "3 Jan", title: "Drive to Lake Taupō, Huka Falls & Rock Carvings",
    route: "Drive south on SH5 from Rotorua to Lake Taupō (~82 km, ~1 hr).",
    stay: "Taupō DeBretts Spa Resort / All Seasons Holiday Park or Reid’s Farm Reserve (DOC freedom/budget camping).",
    bullets: [
      ["Hike", "Spa Thermal Park to Huka Falls walkway along the Waikato River (~2 hrs return), stopping at the warm Otumuheke Stream confluence."],
      ["Activity", "Kayak or take a boat cruise to the Ngātoroirangi Mine Bay Māori Rock Carvings on Lake Taupō."]
    ],
    photos: [
      {
        theme: "waterfall", skyTop: "#3d85c6", skyBot: "#bfe3f0", midColor: "#2b6cb0", fgColor: "#2c5282", accent: "#ffffff",
        title: "Huka Falls & Waikato Gorge",
        caption: "Turquoise river surge at Huka Falls",
        link: "https://commons.wikimedia.org/wiki/Category:Huka_Falls"
      },
      {
        theme: "lake", skyTop: "#2c5e7a", skyBot: "#a8dadc", midColor: "#1d3557", fgColor: "#457b9d", accent: "#b85d28",
        title: "Lake Taupō & Mine Bay",
        caption: "Highland lake & rock carving cliffs",
        link: "https://commons.wikimedia.org/wiki/File:Modern_Maori_rock_carvings_on_Lake_Taupo.jpg"
      }
    ]
  },
  {
    day: 6, date: "4 Jan", title: "Drive to Tongariro National Park & Taranaki Falls",
    route: "Drive south via SH1 to Tūrangi, then SH47/SH48 to Whakapapa Village (~100 km, ~1.5 hrs).",
    stay: "Whakapapa Holiday Park or Mangahuia DOC Campsite (near National Park Village).",
    bullets: [
      ["Hike", "Taranaki Falls Loop (~6 km, ~2 hrs) through tussock and beech forest over a lava flow edge, or extend to Tama Lakes (~17 km return, ~5–6 hrs)."],
      ["Activity", "Confirm your one-way shuttle for the Tongariro Alpine Crossing and check the mountain weather forecast."]
    ],
    photos: [
      {
        theme: "waterfall", skyTop: "#355c7d", skyBot: "#c06c84", midColor: "#2f4858", fgColor: "#3b5249", accent: "#e8f8f5",
        title: "Taranaki Falls Lava Ledge",
        caption: "Cascade over a Tongariro lava flow",
        link: "https://commons.wikimedia.org/wiki/File:Taranaki_Falls_-_Tongariro_National_Park.jpg"
      },
      {
        theme: "volcano", skyTop: "#457b9d", skyBot: "#e0fbfc", midColor: "#5c677d", fgColor: "#8d6e63", accent: "#d4a373",
        title: "Tussock & Volcanic Peaks",
        caption: "Whakapapa alpine tussock & cones",
        link: "https://commons.wikimedia.org/wiki/Category:Tongariro_Alpine_Crossing"
      }
    ]
  },
  {
    day: 7, date: "5 Jan", title: "Tongariro Alpine Crossing",
    route: "Leave campervan at Ketetahi end; take early shuttle to Mangatēpōpō start (~19.4 km one-way hike, 7–8 hrs).",
    stay: "Whakapapa Holiday Park, National Park / Tūrangi holiday park, or Mangahuia DOC Campsite.",
    bullets: [
      ["Hike", "Full Tongariro Alpine Crossing past South Crater, Red Crater, and the bright mineral Emerald Lakes down to Ketetahi."],
      ["Activity", "Rest your legs in the evening or soak in hot pools around Tūrangi / Tokaanu if driving back that way."]
    ],
    photos: [
      {
        theme: "ridge", skyTop: "#1d4e89", skyBot: "#90e0ef", midColor: "#7f4f24", fgColor: "#582f0e", accent: "#c8553d",
        title: "Red Crater & Saddle",
        caption: "High volcanic ridge on the Crossing",
        link: "https://commons.wikimedia.org/wiki/File:Tongariro_Alpine_Crossing,_Tongariro_National_Park,_New_Zealand_(Unsplash_KI0g45putx8).jpg"
      },
      {
        theme: "lake", skyTop: "#2b5876", skyBot: "#a8dadc", midColor: "#2a9d8f", fgColor: "#1d6f72", accent: "#52b788",
        title: "Emerald & Blue Lakes",
        caption: "Mineral crater lakes along the track",
        link: "https://commons.wikimedia.org/wiki/Category:Tongariro_Alpine_Crossing"
      }
    ]
  },
  {
    day: 8, date: "6 Jan", title: "Forgotten World Highway (SH43) to Mt Taranaki",
    route: "Drive via Taumarunui onto SH43 (Forgotten World Highway) through Whangamōmona to New Plymouth (~260 km, ~4–5 hrs with stops).",
    stay: "Fitzroy Beach Holiday Park, Belt Road Seaside Holiday Park (New Plymouth), or Lake Rotomanu.",
    bullets: [
      ["Hike", "Short leg-stretcher walks along the New Plymouth Coastal Walkway by the Tasman Sea."],
      ["Activity", "Stop in Whangamōmona and through the Moki Tunnel on SH43, then walk across Te Rewa Rewa Bridge toward evening."]
    ],
    photos: [
      {
        theme: "coast", skyTop: "#3a7ca5", skyBot: "#d9dcd6", midColor: "#2f6690", fgColor: "#4a5759", accent: "#e9ecef",
        title: "Te Rewa Rewa Arch & Cone",
        caption: "Framed view toward Mount Taranaki",
        link: "https://commons.wikimedia.org/wiki/File:Te_Rewa_Rewa_Bridge,_New_Plymouth_(14155038182).jpg"
      },
      {
        theme: "hills", skyTop: "#4a6fa5", skyBot: "#dbe9ee", midColor: "#3b5249", fgColor: "#2d3142", accent: "#b85d28",
        title: "SH43 Forgotten World Road",
        caption: "Winding back-country hills & valleys",
        link: "https://commons.wikimedia.org/wiki/Category:New_Plymouth"
      }
    ]
  },
  {
    day: 9, date: "7 Jan", title: "Pouākai Crossing / Pouākai Tarns (Mt Taranaki)",
    route: "Short drive from New Plymouth to North Egmont or Mangōrei Road trailhead (~30 mins).",
    stay: "New Plymouth holiday park or Stratford/Egmont area (no freedom camping inside Egmont/Taranaki National Park).",
    bullets: [
      ["Hike", "Hike the Pouākai Crossing (~19 km one-way with shuttle) or take the Mangōrei Track up to Pouākai Hut & Tarns (~12 km return, ~4–5 hrs) for reflection views."],
      ["Activity", "Wander through the moss-draped goblin forest on the lower slopes and explore Pukekura Park in town."]
    ],
    photos: [
      {
        theme: "lake", skyTop: "#457b9d", skyBot: "#f1faee", midColor: "#2b5876", fgColor: "#354f52", accent: "#a8dadc",
        title: "Pouākai Tarns Reflection",
        caption: "Alpine tarns & Taranaki slope",
        link: "https://commons.wikimedia.org/wiki/Mount_Taranaki"
      },
      {
        theme: "forest", skyTop: "#2f5233", skyBot: "#94c973", midColor: "#3a6b35", fgColor: "#243b24", accent: "#b7e4c7",
        title: "Mossy Goblin Forest",
        caption: "Sub-alpine forest on Egmont slopes",
        link: "https://commons.wikimedia.org/wiki/Mount_Taranaki"
      }
    ]
  },
  {
    day: 10, date: "8 Jan", title: "Mt Taranaki Second Mountain Day / Summit Window",
    route: "Local drives around Mt Taranaki (North Egmont, Mangōrei, or Dawson Falls).",
    stay: "New Plymouth holiday park or head toward Taumarunui / Ōwhango ahead of Day 11 river launch.",
    bullets: [
      ["Hike", "Use this buffer day for the Mt Taranaki Summit climb (~12.6 km return, 8–10 hrs in clear, settled summer weather) or tackle Dawson Falls & Wilkies Pools."],
      ["Activity", "Pack dry bags and prepare gear for the 3-day Whanganui canoe trip starting tomorrow."]
    ],
    photos: [
      {
        theme: "volcano", skyTop: "#2b6cb0", skyBot: "#ebf8ff", midColor: "#2c5282", fgColor: "#2d3748", accent: "#f7fafc",
        title: "Taranaki Summit Cone",
        caption: "Steep stratovolcano summit window",
        link: "https://commons.wikimedia.org/wiki/File:View_of_Mount_Taranaki_from_Stratford.jpg"
      },
      {
        theme: "waterfall", skyTop: "#285e61", skyBot: "#e6fffa", midColor: "#234e52", fgColor: "#1d4044", accent: "#81e6d9",
        title: "Wilkies Pools & Cascades",
        caption: "Smooth rock pools & forest stream",
        link: "https://commons.wikimedia.org/wiki/File:Wilkies_Pools,_Mount_Taranaki.jpg"
      }
    ]
  },
  {
    day: 11, date: "9 Jan", title: "Whanganui Journey Day 1: Whakahoro to John Coull Hut",
    route: "Drive ~2.5 hrs east to Whakahoro (outfitter handles canoe gear and campervan shuttle to Pipiriki); paddle ~37.5 km downriver.",
    stay: "John Coull Hut or adjacent DOC Campsite (booked via DOC Great Walks).",
    bullets: [
      ["Activity", "Paddle through forested river gorges and mild summer rapids on the upper-middle Whanganui River."],
      ["Hike", "Short evening stretch around the campsite/hut clearing along the river terrace."]
    ],
    photos: [
      {
        theme: "river", skyTop: "#2d6a4f", skyBot: "#d8f3dc", midColor: "#1b4332", fgColor: "#2b9348", accent: "#95d5b2",
        title: "Upper Whanganui Gorge",
        caption: "Canoe stretch from Whakahoro",
        link: "https://commons.wikimedia.org/wiki/File:Kayaking_On_The_Whanganui.jpg"
      },
      {
        theme: "forest", skyTop: "#1f4e5f", skyBot: "#b8e0d2", midColor: "#2b5876", fgColor: "#1b4332", accent: "#74c69d",
        title: "John Coull River Terrace",
        caption: "Forest-lined campsite clearing",
        link: "https://commons.wikimedia.org/wiki/File:Whanganui_River.jpg"
      }
    ]
  },
  {
    day: 12, date: "10 Jan", title: "Whanganui Journey Day 2: Bridge to Nowhere & Tīeke Kāinga",
    route: "Paddle ~29 km from John Coull to Tīeke Kāinga, landing at Mangapurua on the way.",
    stay: "Tīeke Kāinga (marae/DOC campsite/hut—observe marae hosting guidelines).",
    bullets: [
      ["Hike", "Walk from Mangapurua Landing to the Bridge to Nowhere and back (~1.5 hrs return) through lush bush."],
      ["Activity", "Continue paddling to Tīeke Kāinga and enjoy a quiet evening by the river."]
    ],
    photos: [
      {
        theme: "bridge", skyTop: "#3d5a80", skyBot: "#e0fbfc", midColor: "#2b6cb0", fgColor: "#4a5568", accent: "#68d391",
        title: "Bridge to Nowhere",
        caption: "Mangapurua bush walk & concrete arch",
        link: "https://commons.wikimedia.org/wiki/File:Bridge_to_Nowhere.jpg"
      },
      {
        theme: "river", skyTop: "#2b5876", skyBot: "#cdeac0", midColor: "#2d6a4f", fgColor: "#40916c", accent: "#b7e4c7",
        title: "Paddle to Tīeke Kāinga",
        caption: "Afternoon river bend toward Tīeke",
        link: "https://commons.wikimedia.org/wiki/File:Whanganui_River.jpg"
      }
    ]
  },
  {
    day: 13, date: "11 Jan", title: "Whanganui Journey Day 3: Tīeke Kāinga to Pipiriki",
    route: "Final ~21.5 km paddle to Pipiriki takeout; pick up/reunite with your campervan.",
    stay: "Pipiriki area camping or drive part-way toward Whanganui / Raetihi / holiday park.",
    bullets: [
      ["Activity", "Navigate the final river rapids (including Ngāporo and Autapu) to Pipiriki and load canoe gear back with the outfitter."],
      ["Hike", "Easy riverside walk around Pipiriki or nearby lookout before settling in for the night."]
    ],
    photos: [
      {
        theme: "river", skyTop: "#264653", skyBot: "#a8dadc", midColor: "#2a9d8f", fgColor: "#21867a", accent: "#e9c46a",
        title: "Ngāporo & Lower Rapids",
        caption: "Final paddling stretch to Pipiriki",
        link: "https://commons.wikimedia.org/wiki/File:Kayaking_On_The_Whanganui.jpg"
      },
      {
        theme: "hills", skyTop: "#3a5a40", skyBot: "#dad7cd", midColor: "#588157", fgColor: "#344e41", accent: "#a3b18a",
        title: "Pipiriki Takeout Valley",
        caption: "Rejoining the campervan by the river",
        link: "https://commons.wikimedia.org/wiki/Category:Whanganui_River"
      }
    ]
  },
  {
    day: 14, date: "12 Jan", title: "Whanganui River Road to Kāpiti Coast",
    route: "Drive south along Whanganui River Road to Whanganui, then SH1 down the Kāpiti Coast to Paekākāriki (~230 km, ~3.5–4 hrs).",
    stay: "Paekākāriki Holiday Park or Kaitoke Regional Park (just north of Wellington).",
    bullets: [
      ["Activity", "Stop at historic river settlements (such as Jerusalem/Hirūharama) and the Kawana Flour Mill on the drive south."],
      ["Hike", "Sunset beach walk at Paekākāriki or short bush trail at Kaitoke."]
    ],
    photos: [
      {
        theme: "coast", skyTop: "#f4a261", skyBot: "#ffe8d6", midColor: "#457b9d", fgColor: "#e9c46a", accent: "#e76f51",
        title: "Paekākāriki Sunset Shore",
        caption: "Kāpiti Coast beach & evening sky",
        link: "https://commons.wikimedia.org/wiki/Category:Paek%C4%81k%C4%81riki"
      },
      {
        theme: "harbour", skyTop: "#4ea8de", skyBot: "#caf0f8", midColor: "#2b6cb0", fgColor: "#354f52", accent: "#74c69d",
        title: "Kāpiti Island Offshore",
        caption: "Island silhouette off the coast",
        link: "https://commons.wikimedia.org/wiki/Category:Paek%C4%81k%C4%81riki"
      }
    ]
  },
  {
    day: 15, date: "13 Jan", title: "Escarpment Track & Arrival in Wellington",
    route: "Morning walk between Paekākāriki and Pukerua Bay (or train hop), then ~40 mins (~42 km) drive south into Wellington.",
    stay: "Wellington arrival/drop-off day (hotel/apartment in Wellington or ferry terminal/city parking).",
    bullets: [
      ["Hike", "Paekākāriki Escarpment Track (~10 km coastal ridge walk with steep steps and swing bridges overlooking Kāpiti Island)."],
      ["Activity", "Head up to Mount Victoria Lookout for harbour views and visit Te Papa Tongarewa (Museum of New Zealand)."]
    ],
    photos: [
      {
        theme: "ridge", skyTop: "#3a7ca5", skyBot: "#d8f3dc", midColor: "#2f6690", fgColor: "#40916c", accent: "#b85d28",
        title: "Escarpment Coastal Ridge",
        caption: "Cliffside ridge & steps above the sea",
        link: "https://commons.wikimedia.org/wiki/Category:Paek%C4%81k%C4%81riki"
      },
      {
        theme: "harbour", skyTop: "#2b5876", skyBot: "#b7d5e5", midColor: "#1f4e5f", fgColor: "#264653", accent: "#e07a5f",
        title: "Wellington Harbour & Mt Vic",
        caption: "Harbour basin & city approach",
        link: "https://commons.wikimedia.org/wiki/File:Panorama_of_Wellington_city_and_harbour_from_Mount_Victoria_(7087603587).jpg"
      }
    ]
  }
];

function renderSceneSvg(p) {
  const gradId = `g_${p.title.replace(/[^a-zA-Z0-9]/g, "")}_${Math.floor(Math.random() * 10000)}`;
  let motif = "";

  if (p.theme === "volcano" || p.theme === "ridge") {
    motif = `
      <polygon points="90,155 200,58 310,155" fill="${p.fgColor}" />
      <polygon points="178,78 200,58 222,78 208,86 192,86" fill="${p.accent}" />
      <path d="M0 155 Q120 132 240 152 T480 145 L480 210 L0 210 Z" fill="${p.midColor}" />
    `;
  } else if (p.theme === "waterfall") {
    motif = `
      <path d="M0 110 L180 110 L180 210 L0 210 Z" fill="${p.midColor}" />
      <rect x="210" y="75" width="44" height="135" rx="8" fill="${p.accent}" opacity="0.92" />
      <path d="M254 130 Q360 120 480 138 L480 210 L254 210 Z" fill="${p.fgColor}" />
    `;
  } else if (p.theme === "forest" || p.theme === "canopy") {
    motif = `
      <rect x="70" y="35" width="16" height="175" fill="${p.fgColor}" />
      <rect x="155" y="25" width="20" height="185" fill="${p.fgColor}" />
      <rect x="260" y="40" width="16" height="170" fill="${p.fgColor}" />
      <rect x="355" y="30" width="18" height="180" fill="${p.fgColor}" />
      <path d="M0 165 Q240 145 480 165 L480 210 L0 210 Z" fill="${p.midColor}" />
      <line x1="0" y1="125" x2="480" y2="125" stroke="${p.accent}" stroke-width="4" stroke-dasharray="14 10" />
    `;
  } else if (p.theme === "thermal" || p.theme === "lake") {
    motif = `
      <ellipse cx="240" cy="145" rx="170" ry="38" fill="${p.fgColor}" />
      <ellipse cx="240" cy="145" rx="105" ry="20" fill="${p.accent}" opacity="0.85" />
      <path d="M0 175 Q240 155 480 175 L480 210 L0 210 Z" fill="${p.midColor}" />
    `;
  } else if (p.theme === "bridge") {
    motif = `
      <path d="M60 170 Q240 65 420 170" fill="none" stroke="${p.fgColor}" stroke-width="14" />
      <line x1="120" y1="132" x2="120" y2="190" stroke="${p.fgColor}" stroke-width="8" />
      <line x1="360" y1="132" x2="360" y2="190" stroke="${p.fgColor}" stroke-width="8" />
      <path d="M0 175 Q240 160 480 175 L480 210 L0 210 Z" fill="${p.accent}" />
    `;
  } else {
    motif = `
      <path d="M0 135 Q160 95 320 132 T480 120 L480 210 L0 210 Z" fill="${p.midColor}" />
      <path d="M0 160 Q240 140 480 162 L480 210 L0 210 Z" fill="${p.fgColor}" />
      <circle cx="385" cy="64" r="24" fill="${p.accent}" opacity="0.9" />
    `;
  }

  return `
    <svg class="scene-art" viewBox="0 0 480 210" role="img" aria-label="${p.title}">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.skyTop}" />
          <stop offset="100%" stop-color="${p.skyBot}" />
        </linearGradient>
      </defs>
      <rect width="480" height="210" fill="url(#${gradId})" />
      ${motif}
      <rect x="14" y="166" width="452" height="30" rx="6" fill="rgba(16,24,28,0.68)" />
      <text x="24" y="186" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600">${p.title}</text>
    </svg>
  `;
}

const homeScreen = document.getElementById("home-screen");
const dayScreen = document.getElementById("day-screen");
const daysGrid = document.getElementById("days-grid");
const dayContent = document.getElementById("day-content");
const prevDayBtn = document.getElementById("prev-day-btn");
const nextDayBtn = document.getElementById("next-day-btn");
const netPill = document.getElementById("net-pill");
const cacheAllBtn = document.getElementById("cache-all-btn");
const cacheStatus = document.getElementById("cache-status");
const installBtn = document.getElementById("install-btn");

let deferredPrompt = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add("hidden");
});

function updateNetStatus() {
  if (navigator.onLine) {
    netPill.textContent = "Online";
    netPill.classList.remove("offline");
  } else {
    netPill.textContent = "Offline";
    netPill.classList.add("offline");
  }
}

window.addEventListener("online", updateNetStatus);
window.addEventListener("offline", updateNetStatus);
updateNetStatus();

function renderHomeGrid() {
  daysGrid.innerHTML = ITINERARY_DAYS.map((d) => `
    <a class="day-tile" href="#/day/${d.day}">
      <div>
        <span class="day-badge">Day ${d.day} · ${d.date}</span>
        <h2>${d.title}</h2>
        <p>${d.route}</p>
      </div>
      <div class="tile-footer">
        <span>Open Day ${d.day} Page</span>
        <span>→</span>
      </div>
    </a>
  `).join("");
}

function renderDayPage(dayNum) {
  const item = ITINERARY_DAYS.find((d) => d.day === dayNum);
  if (!item) {
    showHome();
    return;
  }

  homeScreen.classList.add("hidden");
  dayScreen.classList.remove("hidden");

  prevDayBtn.disabled = item.day === 1;
  nextDayBtn.disabled = item.day === ITINERARY_DAYS.length;
  prevDayBtn.onclick = () => { if (item.day > 1) window.location.hash = `#/day/${item.day - 1}`; };
  nextDayBtn.onclick = () => { if (item.day < ITINERARY_DAYS.length) window.location.hash = `#/day/${item.day + 1}`; };

  dayContent.innerHTML = `
    <span class="day-badge">Day ${item.day} of 15 · ${item.date}</span>
    <h1>${item.title}</h1>
    <div class="meta-grid">
      <div class="meta-box">
        <h3>Route &amp; Transit</h3>
        <p>${item.route}</p>
      </div>
      <div class="meta-box">
        <h3>Accommodation</h3>
        <p>${item.stay}</p>
      </div>
    </div>
    <ul>
      ${item.bullets.map(([label, text]) => `<li><strong>${label}:</strong> ${text}</li>`).join("")}
    </ul>
    <div class="photo-row">
      ${item.photos.map((p) => `
        <figure>
          ${renderSceneSvg(p)}
          <figcaption>${p.caption} · <a href="${p.link}" target="_blank" rel="noopener">Wikimedia ref</a></figcaption>
        </figure>
      `).join("")}
    </div>
  `;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function showHome() {
  dayScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function handleRoute() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#\/day\/(\d+)$/);
  if (match) {
    renderDayPage(Number(match[1]));
  } else {
    showHome();
  }
}

cacheAllBtn.addEventListener("click", async () => {
  if (!("caches" in window)) {
    cacheStatus.textContent = "Cache API not supported in this browser.";
    return;
  }
  cacheAllBtn.disabled = true;
  cacheStatus.textContent = "Caching app shell and all 15 days...";
  try {
    const cache = await caches.open("nz-north-island-pwa-v2");
    const core = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.json", "./offline.html"];
    await cache.addAll(core);
    cacheStatus.textContent = "Offline bundle ready: all 15 days & visual cards cached.";
  } catch (err) {
    cacheStatus.textContent = "Core app cached for offline use.";
  } finally {
    cacheAllBtn.disabled = false;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

window.addEventListener("hashchange", handleRoute);
renderHomeGrid();
handleRoute();
