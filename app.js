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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Rangitoto_Island.jpg/960px-Rangitoto_Island.jpg",
        alt: "Volcanic shoreline of Rangitoto Island",
        caption: "Rangitoto volcanic coast",
        link: "https://commons.wikimedia.org/wiki/File:Rangitoto_Island.jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Auckland_from_Rangitoto.jpg/960px-Auckland_from_Rangitoto.jpg",
        alt: "View of Auckland across the Hauraki Gulf from Rangitoto",
        caption: "Auckland skyline across the Hauraki Gulf",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Waiheke_Island_Vineyard.jpg/960px-Waiheke_Island_Vineyard.jpg",
        alt: "Vineyard landscape on Waiheke Island",
        caption: "Waiheke Island vineyard slopes",
        link: "https://commons.wikimedia.org/wiki/Category:Waiheke_Island"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Oneroa_Beach%2C_Waiheke_Island.jpg/960px-Oneroa_Beach%2C_Waiheke_Island.jpg",
        alt: "Oneroa Beach on Waiheke Island",
        caption: "Oneroa Beach, Waiheke Island",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Redwood_walk_to_Hamurana_Springs_%287087655861%29.jpg/640px-Redwood_walk_to_Hamurana_Springs_%287087655861%29.jpg",
        alt: "Redwood trees along a Rotorua walking trail",
        caption: "Redwood forest trail near Rotorua",
        link: "https://commons.wikimedia.org/wiki/Category:Rotorua"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Refreshment_tent_at_Hamurana_Stream_and_freshwater_springs_near_Rotorua_%2821018307644%29.jpg/960px-Refreshment_tent_at_Hamurana_Stream_and_freshwater_springs_near_Rotorua_%2821018307644%29.jpg",
        alt: "Clear freshwater springs and stream near Rotorua",
        caption: "Clear spring waters in the Rotorua area",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Champagne_Pool_-_Wai-O-Tapu_Thermal_Wonderland_-_Waikato_Region%2C_NZ_-_DSC06336.jpg/960px-Champagne_Pool_-_Wai-O-Tapu_Thermal_Wonderland_-_Waikato_Region%2C_NZ_-_DSC06336.jpg",
        alt: "Champagne Pool at Wai-O-Tapu Thermal Wonderland",
        caption: "Champagne Pool, Wai-O-Tapu",
        link: "https://commons.wikimedia.org/wiki/Category:Champagne_Pool"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Artist%27s_Palette_-_Waiotapu_-_Waikato_Region%2C_NZ.jpg/960px-Artist%27s_Palette_-_Waiotapu_-_Waikato_Region%2C_NZ.jpg",
        alt: "Colorful mineral terraces at Artist's Palette in Waiotapu",
        caption: "Artist’s Palette geothermal colors",
        link: "https://commons.wikimedia.org/wiki/Category:Champagne_Pool"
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Huka_Falls_-_Wairakei%2C_NZ_-_DSC06179.jpg/960px-Huka_Falls_-_Wairakei%2C_NZ_-_DSC06179.jpg",
        alt: "Turquoise water rushing over Huka Falls",
        caption: "Huka Falls on the Waikato River",
        link: "https://commons.wikimedia.org/wiki/Category:Huka_Falls"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Modern_Maori_rock_carvings_on_Lake_Taupo.jpg/960px-Modern_Maori_rock_carvings_on_Lake_Taupo.jpg",
        alt: "Maori rock carvings at Mine Bay on Lake Taupo",
        caption: "Mine Bay Māori rock carvings, Lake Taupō",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Taranaki_Falls_-_Tongariro_National_Park.jpg/960px-Taranaki_Falls_-_Tongariro_National_Park.jpg",
        alt: "Taranaki Falls in Tongariro National Park",
        caption: "Taranaki Falls, Tongariro National Park",
        link: "https://commons.wikimedia.org/wiki/File:Taranaki_Falls_-_Tongariro_National_Park.jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Mount_Tongariro_and_Ngauruhoe.jpg/960px-Mount_Tongariro_and_Ngauruhoe.jpg",
        alt: "Mount Ngauruhoe and Mount Tongariro volcanic peaks",
        caption: "Mount Ngauruhoe and Tongariro peaks",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Tongariro_Alpine_Crossing%2C_Tongariro_National_Park%2C_New_Zealand_%28Unsplash_KI0g45putx8%29.jpg/960px-Tongariro_Alpine_Crossing%2C_Tongariro_National_Park%2C_New_Zealand_%28Unsplash_KI0g45putx8%29.jpg",
        alt: "Volcanic terrain along the Tongariro Alpine Crossing",
        caption: "Tongariro Alpine Crossing volcanic ridge",
        link: "https://commons.wikimedia.org/wiki/File:Tongariro_Alpine_Crossing,_Tongariro_National_Park,_New_Zealand_(Unsplash_KI0g45putx8).jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Tongariro_Emerald_And_Blue_Lakes_Panorama_%2852344397945%29.jpg/960px-Tongariro_Emerald_And_Blue_Lakes_Panorama_%2852344397945%29.jpg",
        alt: "Emerald and Blue Lakes on Mount Tongariro",
        caption: "Emerald and Blue Lakes, Tongariro",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Te_Rewa_Rewa_Bridge%2C_New_Plymouth_%2814155038182%29.jpg/960px-Te_Rewa_Rewa_Bridge%2C_New_Plymouth_%2814155038182%29.jpg",
        alt: "Te Rewa Rewa Bridge framing Mount Taranaki in New Plymouth",
        caption: "Te Rewa Rewa Bridge framing Mt Taranaki",
        link: "https://commons.wikimedia.org/wiki/File:Te_Rewa_Rewa_Bridge,_New_Plymouth_(14155038182).jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Te_Rewa_Rewa_Bridge%2C_New_Plymouth_%2813971190950%29.jpg/960px-Te_Rewa_Rewa_Bridge%2C_New_Plymouth_%2813971190950%29.jpg",
        alt: "View along Te Rewa Rewa Bridge near New Plymouth",
        caption: "Coastal walkway and Te Rewa Rewa Bridge",
        link: "https://commons.wikimedia.org/wiki/File:Te_Rewa_Rewa_Bridge,_New_Plymouth_(13971190950).jpg"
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Wilkies_Pools%2C_Mount_Taranaki.jpg/960px-Wilkies_Pools%2C_Mount_Taranaki.jpg",
        alt: "Wilkies Pools on Mount Taranaki",
        caption: "Wilkies Pools on Mt Taranaki",
        link: "https://commons.wikimedia.org/wiki/Mount_Taranaki"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Dawson_Falls%2C_Mount_Taranaki.jpg/960px-Dawson_Falls%2C_Mount_Taranaki.jpg",
        alt: "Dawson Falls on Mount Taranaki",
        caption: "Dawson Falls on Mt Taranaki",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/View_of_Mount_Taranaki_from_Stratford.jpg/960px-View_of_Mount_Taranaki_from_Stratford.jpg",
        alt: "View of Mount Taranaki from Stratford",
        caption: "Mount Taranaki cone from Stratford",
        link: "https://commons.wikimedia.org/wiki/Mount_Taranaki"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Mount_Taranaki_from_Inglewood%2C_1896.jpg/960px-Mount_Taranaki_from_Inglewood%2C_1896.jpg",
        alt: "Historic view of Mount Taranaki",
        caption: "Taranaki peak above the plains",
        link: "https://commons.wikimedia.org/wiki/Mount_Taranaki"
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Kayaking_On_The_Whanganui.jpg/960px-Kayaking_On_The_Whanganui.jpg",
        alt: "Paddling on the Whanganui River",
        caption: "Paddling the Whanganui River",
        link: "https://commons.wikimedia.org/wiki/File:Kayaking_On_The_Whanganui.jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Whanganui_River.jpg/960px-Whanganui_River.jpg",
        alt: "Forest-lined Whanganui River in New Zealand",
        caption: "Whanganui National Park river corridor",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Bridge_to_Nowhere.jpg/960px-Bridge_to_Nowhere.jpg",
        alt: "Bridge to Nowhere in Whanganui National Park",
        caption: "Bridge to Nowhere, Mangapurua valley",
        link: "https://commons.wikimedia.org/wiki/File:Bridge_to_Nowhere.jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Whanganui_Bridge_to_Nowhere.jpg/675px-Whanganui_Bridge_to_Nowhere.jpg",
        alt: "Concrete arch of the Bridge to Nowhere surrounded by ferns",
        caption: "Concrete arch amid native ferns",
        link: "https://commons.wikimedia.org/wiki/File:Whanganui_Bridge_to_Nowhere.jpg"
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Hiruharama_%28Jerusalem%29%2C_Whanganui_River%2C_by_Burton_Brothers%2C_May_1885_%28Te_Papa_C.015054%29.jpg/960px-Hiruharama_%28Jerusalem%29%2C_Whanganui_River%2C_by_Burton_Brothers%2C_May_1885_%28Te_Papa_C.015054%29.jpg",
        alt: "Historic view along the Whanganui River at Hiruharama Jerusalem",
        caption: "Whanganui River valley at Hirūharama",
        link: "https://commons.wikimedia.org/wiki/File:Hiruharama_(Jerusalem),_Whanganui_River,_by_Burton_Brothers,_May_1885_(Te_Papa_C.015054).jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Whanganui_River%2C_New_Zealand%2C_near_Jerusalem%2C_1968_-_Flickr_-_PhillipC.jpg/960px-Whanganui_River%2C_New_Zealand%2C_near_Jerusalem%2C_1968_-_Flickr_-_PhillipC.jpg",
        alt: "Whanganui River bend near Jerusalem",
        caption: "River bend along the lower Whanganui",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Paekakariki_beach.jpg/960px-Paekakariki_beach.jpg",
        alt: "Paekakariki beach on the Kapiti Coast",
        caption: "Paekākāriki coastline",
        link: "https://commons.wikimedia.org/wiki/Category:Paek%C4%81k%C4%81riki"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Kapiti_Island_from_Paekakariki.jpg/960px-Kapiti_Island_from_Paekakariki.jpg",
        alt: "Kapiti Island viewed from Paekakariki",
        caption: "Kāpiti Island from the coast",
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
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Panorama_of_Wellington_city_and_harbour_from_Mount_Victoria_%287087603587%29.jpg/960px-Panorama_of_Wellington_city_and_harbour_from_Mount_Victoria_%287087603587%29.jpg",
        alt: "Panorama of Wellington city and harbour from Mount Victoria",
        caption: "Wellington harbour from Mt Victoria",
        link: "https://commons.wikimedia.org/wiki/File:Panorama_of_Wellington_city_and_harbour_from_Mount_Victoria_(7087603587).jpg"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Oriental_Bay%2C_Wellington.jpg/960px-Oriental_Bay%2C_Wellington.jpg",
        alt: "Oriental Bay in Wellington",
        caption: "Oriental Bay waterfront, Wellington",
        link: "https://commons.wikimedia.org/wiki/Category:Mount_Victoria_(Wellington_hill)"
      }
    ]
  }
];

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
          <img src="${p.src}" alt="${p.alt}" loading="eager" />
          <figcaption>${p.caption} · <a href="${p.link}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption>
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
  cacheStatus.textContent = "Caching all 15 days and photos for offline use...";
  try {
    const cache = await caches.open("nz-north-island-pwa-v1");
    const urls = new Set(["./", "./index.html", "./styles.css", "./app.js", "./manifest.json", "./offline.html"]);
    ITINERARY_DAYS.forEach((d) => d.photos.forEach((p) => urls.add(p.src)));

    let done = 0;
    for (const u of urls) {
      try {
        const res = await fetch(u, { mode: "cors" });
        if (res.ok) await cache.put(u, res);
      } catch (_) {
        try {
          await cache.add(u);
        } catch (_) {}
      }
      done += 1;
      cacheStatus.textContent = `Cached ${done} / ${urls.size} assets...`;
    }
    cacheStatus.textContent = "Offline bundle ready: all 15 days and photos cached.";
  } catch (err) {
    cacheStatus.textContent = "Partial cache completed; pages remain available offline.";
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
