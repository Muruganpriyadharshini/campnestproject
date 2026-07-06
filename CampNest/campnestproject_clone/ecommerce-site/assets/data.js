/* =========================================================
   DATA — shared across every page
========================================================= */
const CATEGORIES = [
  {id:'tents', name:'Tents & Shelter', desc:'Weatherproof shelter for every season, from ultralight solo tarps to basecamp tents.', color:'#1B3A2F'},
  {id:'packs', name:'Backpacks', desc:'Trail-tested carry systems built for multi-day mileage and heavy loads alike.', color:'#6B8F71'},
  {id:'footwear', name:'Footwear', desc:'Grippy, breathable, and built to survive scree fields and river crossings.', color:'#C1622D'},
  {id:'cookware', name:'Cookware', desc:'Titanium and stainless kits that boil fast and pack down small.', color:'#8a6d3b'},
];

const ICONS = {
  tent:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 15 L90 80 H10 Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M50 15 V80" stroke="currentColor" stroke-width="3"/><path d="M35 80 L50 50 L65 80" stroke="currentColor" stroke-width="3"/></svg>`,
  pack:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="30" width="44" height="55" rx="10" stroke="currentColor" stroke-width="3"/><path d="M35 30 V20 a15 15 0 0 1 30 0 v10" stroke="currentColor" stroke-width="3"/><rect x="38" y="42" width="24" height="18" rx="3" stroke="currentColor" stroke-width="3"/></svg>`,
  boot:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M35 20 V55 L20 65 Q15 70 20 80 H80 Q85 80 85 74 Q85 65 70 62 L55 55 V20 Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M20 80 H85" stroke="currentColor" stroke-width="3"/></svg>`,
  pot:`<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25 45 H75 V70 Q75 82 50 82 Q25 82 25 70 Z" stroke="currentColor" stroke-width="3"/><path d="M20 45 H80" stroke="currentColor" stroke-width="3"/><path d="M15 38 L25 45 M85 38 L75 45" stroke="currentColor" stroke-width="3"/></svg>`,
};

const PRODUCTS = [
  {id:1, title:'Ridgeline 2P Tent', cat:'tents', icon:'tent', price:18999, rating:4.6, reviews:128,
    desc:'A freestanding two-person tent with a 3,000mm waterproof rating, double-wall ventilation, and a 20-second pole setup. Packs to the size of a loaf of bread at just 2.1kg.'},
  {id:2, title:'Alpine Bivy Shelter', cat:'tents', icon:'tent', price:9499, rating:4.3, reviews:64,
    desc:'Single-person emergency bivy built from ripstop nylon. Slides into any pack side pocket and sets up in under a minute when the weather turns.'},
  {id:3, title:'Summit Basecamp 4P', cat:'tents', icon:'tent', price:27999, rating:4.8, reviews:203,
    desc:'Four-person basecamp tent with a vestibule large enough for gear storage and cooking in foul weather. Aluminium poles rated for sustained 60km/h wind.'},
  {id:4, title:'Trailhead 40L Pack', cat:'packs', icon:'pack', price:12499, rating:4.7, reviews:311,
    desc:'A 40-litre daypack with a ventilated back panel, hip-belt pockets, and a dedicated hydration sleeve. Built for weekend loops and long day hikes.'},
  {id:5, title:'Basecamp 65L Expedition Pack', cat:'packs', icon:'pack', price:21999, rating:4.5, reviews:97,
    desc:'A load-hauling 65-litre pack with an adjustable torso and removable lid that converts to a summit pack. Rated for week-long resupply carries.'},
  {id:6, title:'Fastpack 22L Running Vest', cat:'packs', icon:'pack', price:8999, rating:4.4, reviews:52,
    desc:'A minimalist running vest with front-loaded soft flasks and a 22-litre capacity for fastpacking missions and long-distance trail races.'},
  {id:7, title:'Traverse Mid Hiking Boot', cat:'footwear', icon:'boot', price:14999, rating:4.6, reviews:412,
    desc:'A waterproof mid-height boot with a Vibram outsole and rockplate underfoot for protection over rough terrain. Breaks in fast, no blisters.'},
  {id:8, title:'Riverford Trail Runner', cat:'footwear', icon:'boot', price:10499, rating:4.5, reviews:189,
    desc:'A quick-draining trail runner built for river crossings and hot, dry trail. Sticky rubber outsole grips wet rock reliably.'},
  {id:9, title:'Glacier Insulated Boot', cat:'footwear', icon:'boot', price:19999, rating:4.7, reviews:76,
    desc:'A 400g insulated winter boot rated to -30°C, with a gaiter-compatible collar and a crampon-ready welt.'},
  {id:10, title:'Ember Titanium Cook Set', cat:'cookware', icon:'pot', price:6999, rating:4.8, reviews:265,
    desc:'A nesting titanium pot and pan set that weighs just 310g, with a folding handle and a lid that doubles as a strainer.'},
  {id:11, title:'Basecamp Stove Duo', cat:'cookware', icon:'pot', price:5499, rating:4.4, reviews:140,
    desc:'A dual-burner canister stove for basecamp cooking, with wind-resistant burner heads and simmer control.'},
  {id:12, title:'Packable Camp Mug', cat:'cookware', icon:'pot', price:1899, rating:4.2, reviews:88,
    desc:'A collapsible silicone mug that packs flat and holds 450ml. Heat-resistant to 200°C for camp coffee at altitude.'},
];
