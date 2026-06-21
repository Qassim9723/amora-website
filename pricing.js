/* ===========================================================
   THE AMORA — pricing loader
   Loads /data/pricing.json (falls back to baked-in defaults if
   the file can't be fetched, e.g. opened directly from disk
   instead of a real web server). Admin edits are written back
   to pricing.json (downloaded) AND mirrored into localStorage
   so the admin's own browser previews changes instantly.
   =========================================================== */
(function(){
  const DEFAULTS = {
    "currency": "USD", "symbol": "$", "updated": "2026-06-20",
    "rooms": {
      "deluxe":  { "name": "Deluxe Double Room",   "price": 45, "unit": "per night", "note": "Breakfast included" },
      "premier": { "name": "Premier Double Room",  "price": 65, "unit": "per night", "note": "Breakfast included" },
      "triple":  { "name": "Triple / Family Room", "price": 80, "unit": "per night", "note": "Breakfast included" }
    },
    "safari": {
      "lagoon": { "name": "Lagoon & Mangrove Safari", "price": 20, "unit": "per person" },
      "kumana": { "name": "Kumana National Park Safari", "price": 45, "unit": "per person" },
      "sunset": { "name": "Sunset Boat Safari", "price": 15, "unit": "per person" }
    },
    "vehicle": {
      "van": { "name": "Van / KDH \u2013 Island-wide", "price": 70, "unit": "per day" },
      "car": { "name": "Car Rental (with driver)", "price": 40, "unit": "per day" },
      "bike": { "name": "Motorbike Rental", "price": 12, "unit": "per day" },
      "scooter": { "name": "Scooter Rental", "price": 10, "unit": "per day" },
      "airport": { "name": "Airport Pickup / Drop-off", "price": 60, "unit": "per transfer" }
    },
    "surf": {
      "lesson": { "name": "Surf Lesson (2 hrs, with instructor)", "price": 20, "unit": "per person" },
      "rental": { "name": "Surfboard Rental", "price": 8, "unit": "per day" },
      "package": { "name": "5-Day Surf Package", "price": 85, "unit": "per person" }
    },
    "extra": { "camping": { "name": "Night Camping", "price": 18, "unit": "per person" } }
  };

  const LS_KEY = 'amora_pricing_override';

  function getPath(obj, path){
    return path.split('.').reduce((o,k)=> (o && o[k] !== undefined) ? o[k] : undefined, obj);
  }

  function rootPath(){
    // works whether the page sits at the site root, no matter the host
    return 'data/pricing.json';
  }

  async function load(){
    let data = null;
    try{
      const res = await fetch(rootPath(), {cache:'no-store'});
      if(res.ok) data = await res.json();
    }catch(e){ /* fetch blocked (e.g. file:// ) -> fall back below */ }

    // local admin override (same browser) always wins, so price edits
    // preview instantly before the JSON file is re-uploaded
    try{
      const local = localStorage.getItem(LS_KEY);
      if(local) data = JSON.parse(local);
    }catch(e){}

    if(!data) data = DEFAULTS;
    window.AMORA_PRICING = data;
    render(data);
    document.dispatchEvent(new CustomEvent('pricing:ready', {detail:data}));
    return data;
  }

  function fmt(symbol, amount){
    return symbol + Number(amount).toLocaleString();
  }

  function render(data){
    document.querySelectorAll('[data-price]').forEach(el=>{
      const path = el.getAttribute('data-price');
      const val = getPath(data, path);
      if(val === undefined) return;
      el.textContent = fmt(data.symbol || '$', val);
    });
    document.querySelectorAll('[data-price-unit]').forEach(el=>{
      const path = el.getAttribute('data-price-unit');
      const val = getPath(data, path);
      if(val !== undefined) el.textContent = val;
    });
    document.querySelectorAll('[data-price-name]').forEach(el=>{
      const path = el.getAttribute('data-price-name');
      const val = getPath(data, path);
      if(val !== undefined) el.textContent = val;
    });
    document.querySelectorAll('[data-price-note]').forEach(el=>{
      const path = el.getAttribute('data-price-note');
      const val = getPath(data, path);
      if(val !== undefined) el.textContent = val;
    });
  }

  window.AmoraPricing = { load, DEFAULTS, LS_KEY, getPath };
  document.addEventListener('DOMContentLoaded', load);
})();
