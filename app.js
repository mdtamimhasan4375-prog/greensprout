"use strict";
/* GreenSprout — plant nursery & gardening shop. All account, cart, order,
   booking and journal data stays in this browser via localStorage.
   Passwords are kept only as a per-user salted hash and never sent anywhere. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>"$"+Number(n).toFixed(2);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("gs_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("gs_"+k,JSON.stringify(v))}};
const CATS=["Indoor Plants","Succulents & Cacti","Outdoor & Garden","Herbs & Edibles","Pots & Planters","Soil & Care","Tools & Kits"];
const CATIMG={"Indoor Plants":"5858235","Succulents & Cacti":"1470168","Outdoor & Garden":"7657992","Herbs & Edibles":"4503271","Pots & Planters":"793012","Soil & Care":"1301856","Tools & Kits":"4503269"};
/* id,name,cat,price,old,rating,reviews,img,desc,light,water,difficulty,petSafe,sizes,planterColours,badge,humidity,temp,care */
const P=[
[1,"Monstera Deliciosa","Indoor Plants",42.99,54.99,4.9,2841,"5858235","The statement plant: glossy split leaves that unfurl bigger every season. Grown in our greenhouse and shipped in its nursery pot, ready for a bright corner.","Bright","Moderate","Easy",0,["4 in pot","6 in pot","10 in pot"],["Terracotta","Cream","Sage","Charcoal"],"Bestseller","40–60%","18–27°C","Water when the top 5 cm of soil is dry. Give it a moss pole and it will climb happily."],
[2,"Golden Pothos","Indoor Plants",18.99,0,4.8,1932,"1084199","Trailing heart-shaped leaves splashed with gold. Forgiving of missed waterings and low corners — the plant we recommend to every first-time grower.","Low","Low","Easy",0,["4 in pot","6 in pot","8 in hanging basket"],["Terracotta","Cream","Sage"],"","30–50%","16–29°C","Let soil dry halfway between waterings. Snip stem tips to keep it bushy; cuttings root in water in two weeks."],
[3,"Snake Plant Laurentii","Indoor Plants",29.99,38.99,4.8,2210,"2123482","Architectural upright blades edged in gold. Thrives on neglect, tolerates low light and dry air, and asks for water only now and then.","Low","Low","Easy",0,["4 in pot","6 in pot","10 in pot"],["Terracotta","Cream","Charcoal"],"Bestseller","30–40%","15–30°C","Water sparingly — once every 2–3 weeks. Overwatering is the only real way to upset it."],
[4,"Fiddle Leaf Fig","Indoor Plants",64.99,79.99,4.6,987,"6208087","Bold violin-shaped leaves on an elegant trunk. A living sculpture for bright rooms; ours are acclimatised indoors before they ship.","Bright","Moderate","Advanced",0,["6 in pot","10 in pot","14 in pot"],["Terracotta","Cream","Charcoal"],"","40–60%","18–24°C","Keep a steady routine: same bright spot, water when top soil dries, rotate a quarter turn weekly."],
[5,"Peace Lily","Indoor Plants",26.99,32.99,4.7,1544,"4751975","Glossy leaves and white sail-like blooms that return through the year. Famously tells you when it is thirsty with a gentle droop.","Medium","Frequent","Easy",0,["4 in pot","6 in pot","10 in pot"],["Terracotta","Cream","Sage"],"","50–70%","18–27°C","Keep soil evenly moist. It perks up within hours of a drink if it droops."],
[6,"Croton Petra","Indoor Plants",24.99,0,4.5,642,"4503276","A firework of yellow, orange and green veined leaves. The more sun it gets, the louder the colours become.","Bright","Moderate","Moderate",0,["4 in pot","6 in pot"],["Terracotta","Cream"],"New","50–70%","18–27°C","Bright light keeps colours vivid. Water when top soil dries; avoid cold draughts."],
[7,"Hoya Carnosa (Wax Plant)","Indoor Plants",27.99,34.99,4.7,811,"1084188","Waxy trailing vines that reward patience with clusters of porcelain-pink, honey-scented star flowers.","Medium","Low","Easy",1,["4 in pot","6 in hanging basket"],["Terracotta","Cream","Sage"],"Pet-safe","40–60%","16–27°C","Let soil dry out between waterings. Never cut the bare flower spurs — blooms return on them."],
[8,"Echeveria Rosette Trio","Succulents & Cacti",19.99,24.99,4.8,1305,"1903972","Three powdery blue-green rosettes in terracotta. A windowsill garden that asks for sun and almost nothing else.","Direct","Low","Easy",1,["2 in pots (set of 3)","4 in pots (set of 3)"],["Terracotta","Cream"],"Pet-safe","30–40%","16–29°C","Water deeply then let soil dry completely. Bright sun keeps rosettes compact."],
[9,"Desert Cactus Trio","Succulents & Cacti",22.99,0,4.7,968,"1903965","A barrel, a column and a flowering pincushion cactus in matching terracotta — sculptural, slow-growing, nearly indestructible.","Direct","Low","Easy",0,["2 in pots (set of 3)","4 in pots (set of 3)"],["Terracotta","Charcoal"],"","20–40%","18–32°C","Water every 3–4 weeks in summer, barely at all in winter. Handle with tongs, not fingers."],
[10,"Blue Agave","Succulents & Cacti",34.99,44.99,4.6,433,"1382394","Powder-blue architectural rosette for sunny patios and rock gardens. Drought-proof once established.","Direct","Low","Easy",0,["6 in pot","10 in pot"],["Terracotta","Charcoal"],"","20–40%","10–35°C","Full sun, gritty soil, water rarely. Bring indoors before hard frost in cold zones."],
[11,"Euphorbia Cactus Tower","Succulents & Cacti",31.99,0,4.5,389,"5858231","A tall, branching green tower with a cactus silhouette. Fast-growing in bright light and very forgiving of dry spells.","Bright","Low","Easy",0,["6 in pot","10 in pot"],["Terracotta","Cream"],"","30–40%","16–30°C","Water when soil is fully dry. Milky sap can irritate skin — gloves when pruning."],
[12,"Haworthia Zebra Plant","Succulents & Cacti",14.99,18.99,4.8,1120,"6231995","Striped, jewel-like rosette that stays small and tidy. One of the few succulents happy away from a blazing windowsill.","Medium","Low","Easy",1,["2 in pot","4 in pot"],["Terracotta","Cream","Sage"],"Pet-safe","30–50%","16–27°C","Water every 2–3 weeks. Bright indirect light keeps stripes crisp."],
[13,"Garden Rose Bush 'Crimson'","Outdoor & Garden",39.99,49.99,4.7,876,"7657992","Repeat-flowering crimson roses with a classic fragrance from late spring to autumn. Bare-root strength in a potted, garden-ready plant.","Direct","Moderate","Moderate",1,["1 gallon pot","3 gallon pot"],["Terracotta","Charcoal"],"","40–60%","5–30°C","Six hours of sun, deep weekly watering, deadhead spent blooms for repeat flowers."],
[14,"Pink Azalea Shrub","Outdoor & Garden",36.99,0,4.6,654,"1408221","A cloud of pink spring blossom over glossy evergreen leaves. Perfect for shaded borders and woodland corners.","Medium","Moderate","Moderate",0,["1 gallon pot","3 gallon pot"],["Terracotta","Cream"],"","50–70%","5–24°C","Acidic, moist soil and dappled shade. Mulch well; never let roots dry out in summer."],
[15,"White Blossom Shrub","Outdoor & Garden",33.99,42.99,4.5,421,"4503821","Masses of tiny white spring flowers loved by pollinators, followed by tidy green foliage all season.","Bright","Moderate","Easy",1,["1 gallon pot","3 gallon pot"],["Terracotta","Cream"],"Pollinator pick","40–60%","0–28°C","Full sun to part shade. Prune right after flowering to keep the shape neat."],
[16,"Marigold 'Golden Hour' (6 pack)","Outdoor & Garden",12.99,0,4.7,1430,"4750275","Sunny golden blooms that flower non-stop and help guard vegetable beds from pests. A cheerful edge for any border.","Direct","Moderate","Easy",1,["6 pack","12 pack"],["Terracotta"],"Pet-safe","40–60%","15–32°C","Full sun and regular deadheading keep flowers coming until frost."],
[17,"Grape Vine 'Concord'","Outdoor & Garden",44.99,56.99,4.6,512,"708777","Vigorous table-grape vine for pergolas and fences — sweet blue-black fruit and glorious autumn colour.","Direct","Moderate","Moderate",0,["1 gallon pot","3 gallon pot"],["Terracotta","Charcoal"],"","40–60%","-10–32°C","Plant in full sun with a sturdy support. Prune hard in late winter for best fruit."],
[18,"Basil Herb Trio","Herbs & Edibles",16.99,21.99,4.8,2014,"4503271","Genovese, Thai and lemon basil in terracotta — a windowsill pesto factory. Pinch often and harvest generously.","Bright","Frequent","Easy",1,["4 in pots (set of 3)"],["Terracotta","Cream"],"Bestseller","50–70%","18–30°C","Six hours of sun, soil kept moist, pinch flower heads to keep leaves coming."],
[19,"Kitchen Herb Garden Set","Herbs & Edibles",39.99,49.99,4.7,1177,"4503273","Five culinary herbs — rosemary, thyme, mint, oregano and chives — potted, labelled and ready for the kitchen counter.","Bright","Moderate","Easy",1,["Set of 5 (4 in pots)"],["Terracotta","Cream","Sage"],"Pet-safe","40–60%","15–27°C","Bright light; water when top soil dries. Keep mint in its own pot — it likes to travel."],
[20,"Tomato Plant 'Sungold'","Herbs & Edibles",13.99,0,4.8,1688,"1327838","The sweetest cherry tomato we grow: trusses of golden fruit all summer from one sturdy, greenhouse-raised plant.","Direct","Frequent","Moderate",0,["4 in pot","1 gallon pot"],["Terracotta"],"","50–70%","18–32°C","Full sun, consistent watering, feed weekly once flowers appear. Stake early."],
[21,"Terracotta Pot Collection (6)","Pots & Planters",28.99,36.99,4.8,934,"4751972","Six classic Italian-style terracotta pots with drainage holes and saucers, from 4 to 10 inches. Breathable clay roots love.","Any","Any","Easy",1,["Set of 6","Set of 12"],["Terracotta","Cream"],"","—","—","Soak new terracotta before first use so it does not wick moisture from fresh soil."],
[22,"Ceramic Planter Duo with Stand","Pots & Planters",46.99,59.99,4.7,689,"793012","Glazed ceramic planters on a beechwood stand that lifts trailing plants into the light. Drainage hole and plug included.","Any","Any","Easy",1,["8 in duo","10 in duo"],["Cream","Sage","Charcoal"],"","—","—","Use the plug indoors, remove it for outdoor drainage after rain."],
[23,"Three-Tier Plant Shelf","Pots & Planters",89.99,119.99,4.6,457,"4503827","Solid pine three-tier shelf that turns a wall into a green gallery. Holds up to 15 medium pots; wall fixings included.","Any","Any","Easy",1,["Standard 90 cm","Wide 120 cm"],["Natural Pine","Charcoal"],"","—","—","Anchor to the wall before loading the top tier with heavy terracotta."],
[24,"Woven Basket Planter Set","Pots & Planters",34.99,42.99,4.6,723,"1005058","Hand-woven seagrass baskets with waterproof liners — instant warmth for monsteras, ferns and floor plants.","Any","Any","Easy",1,["Set of 2","Set of 3"],["Natural","Sage"],"","—","—","Keep the nursery pot inside the liner and empty any standing water after watering."],
[25,"Organic Potting Mix 20L","Soil & Care",18.99,22.99,4.8,2560,"1301856","Our nursery recipe: coir, bark, perlite and worm castings for airy roots and steady moisture. Peat-free and ready to use.","Any","Any","Easy",1,["10L bag","20L bag","40L bag"],["Natural"],"Bestseller","—","—","Pre-moisten before potting; press gently around roots, never compact hard."],
[26,"Garden Compost & Soil Builder 30L","Soil & Care",21.99,0,4.7,1104,"296230","Rich, screened compost that feeds beds and borders for a full season. Made from garden waste, never peat.","Any","Any","Easy",1,["30L bag","60L (2 bags)"],["Natural"],"","—","—","Spread 5 cm over beds in spring and let worms do the digging."],
[27,"Seedling Starter Kit","Soil & Care",24.99,31.99,4.7,845,"1072824","Everything for a first sowing: 24 biodegradable pots, seed compost, labels and six beginner seed varieties with a sowing calendar.","Bright","Frequent","Easy",1,["Standard kit","Family kit (48 pots)"],["Natural"],"New","60–80%","18–24°C","Keep compost moist and warm until sprouts appear, then move to your brightest sill."],
[28,"Glass Terrarium Kit","Soil & Care",38.99,47.99,4.6,592,"1108572","A miniature landscape under glass: vessel, layered substrate, preserved moss, stones and two slow-growing terrarium plants.","Medium","Low","Moderate",1,["Small 18 cm","Large 26 cm"],["Clear Glass"],"","60–80%","18–24°C","Mist lightly every 2–3 weeks. If condensation never clears, vent the lid for a day."],
[29,"Heritage Garden Tool Set","Tools & Kits",54.99,69.99,4.9,1326,"4503269","Ash-handled trowel, hand fork, cultivator and bypass secateurs in a waxed-canvas roll. Tools that outlast trends.","Any","Any","Easy",1,["4-piece set","7-piece set"],["Natural Ash","Sage"],"Bestseller","—","—","Clean and oil blades after use; sharpen secateurs once a season."],
[30,"Galvanised Watering Can 5L","Tools & Kits",27.99,34.99,4.7,918,"4750270","Balanced long-spout can with a removable rose for gentle seedling showers or a steady stream for thirsty pots.","Any","Any","Easy",1,["5L","9L"],["Sage","Charcoal","Cream"],"","—","—","Store empty and upside down in winter to protect the seams."],
[31,"Repotting Essentials Kit","Tools & Kits",32.99,39.99,4.8,764,"4505168","Potting mat, scoop, root rake, moisture meter and gloves — repot on the kitchen table without the soil avalanche.","Any","Any","Easy",1,["Standard kit"],["Sage","Terracotta"],"","—","—","Repot in spring, one pot size up, and water in well to settle the mix."],
[32,"Greenhouse Grow Kit","Tools & Kits",74.99,94.99,4.6,388,"4750265","Mini greenhouse frame, two seed trays, thermometer and shade cloth — extend your season by six weeks at both ends.","Direct","Moderate","Moderate",1,["Compact","Walk-in"],["Sage","Cream"],"","60–90%","10–30°C","Vent on sunny days even in spring; seedlings scorch faster than they chill."]];
const prod=id=>P.find(p=>p[0]===Number(id));
const SIZE_ADD=[0,14,32,58];
const priceFor=(p,sizeIdx)=>p[3]+(SIZE_ADD[sizeIdx]||0);
const REVIEWS=[["Maya R.",5,"Arrived lush and bigger than expected. The care card matched my light exactly and it pushed two new leaves in the first month."],["Daniel K.",5,"Packaging was brilliant — not a bent leaf. This is my third order and quality is consistently excellent."],["Priya S.",4,"Healthy roots, honest sizing, fast delivery. I only wish I had ordered the larger pot straight away."],["Tom W.",5,"As a total beginner I followed the watering notes and it is thriving. The plant clinic team answered my photo question within a day."],["Alina M.",5,"Beautiful colour and zero pests on arrival — I checked every leaf. Already recommended GreenSprout to my sister."],["George H.",4,"Strong plant, well rooted. Took a week to settle after shipping, then growth took off."]];
const WORKSHOPS=[
[1,"Repotting Masterclass","Hands-on repotting: reading roots, choosing pots, soil recipes and aftercare. Bring one plant or practise on ours.","4505168",38,12],
[2,"Terrarium Building Evening","Layer substrate, moss and stone into a living glass landscape to take home, with a care plan for your light.","1108572",52,10],
[3,"Herb Garden Workshop","Sow, pot and plan a kitchen herb garden that actually survives the windowsill — harvest and pruning included.","4503273",34,14],
[4,"Plant Clinic: Bring Your Sick Plant","Our growers diagnose yellow leaves, pests and watering problems one-to-one and write you a recovery plan.","4751975",18,8],
[5,"Propagation Party","Cut, root and swap: pothos, hoya and philodendron cuttings, rooting methods and a take-home propagation station.","1084199",29,16],
[6,"Succulent & Cactus Care","Soil mixes, sun stress colours and the watering rhythm that keeps rosettes compact and flowering.","1470168",32,12]];
const PLANS=[
[1,"Sprout Club","One easy-care plant monthly, chosen for your light, with a terracotta pot and care card.",24,["1 plant / month","Terracotta pot included","Care card + reminders","Pause anytime"]],
[2,"Jungle Club","Two plants monthly — one statement, one trailing — plus seasonal soil and feed top-ups.",42,["2 plants / month","Ceramic planter quarterly","Soil & feed top-ups","Free workshop seat yearly"]],
[3,"Collector Club","One rare or variegated specimen monthly, hand-picked by our head grower with a provenance note.",68,["1 collector plant / month","Hand-picked specimens","Priority plant clinic","Free express delivery"]]];
const GUIDES=[
["Watering without the guesswork","4750270","Most houseplants die from kindness. Learn the finger test, the lift test and why a schedule beats a calendar — then generate your own watering plan below."],
["Reading your light","4503827","North, south, two metres from the glass: what 'bright indirect' really means in your rooms, and how to place each plant so it thrives instead of survives."],
["Repotting, step by step","4505168","Roots circling the drainage hole? Here is when to repot, how big to go, and the soil recipe our nursery uses for aroids, succulents and herbs."],
["Pests: spot and stop them","5858235","Spider mites, mealybug and fungus gnats identified in photos, with gentle treatments that work before you reach for sprays."],
["Pet-safe plant choices","1084188","Cats and dogs explore with their mouths. These families are non-toxic, plus how to keep curious paws out of the soil."],
["Seasonal care calendar","38136","Spring growth, summer watering, autumn slow-down, winter rest: what changes each season and what to stop doing."]];
let toastT;function toast(m){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2800)}
function hashPw(salt,pw){let h=5381;const s=salt+"::"+pw;for(let r=0;r<400;r++){for(let i=0;i<s.length;i++){h=((h<<5)+h+s.charCodeAt(i))>>>0}h=(h^ (h>>>13))>>>0}return h.toString(16)}
const users=()=>store.get("users",[]),session=()=>store.get("session",null);
const me=()=>{const s=session();return s?users().find(u=>u.email===s)||null:null};
const cart=()=>store.get("cart",[]),wish=()=>store.get("wish",[]),compare=()=>store.get("compare",[]);
const cartCount=()=>cart().reduce((a,i)=>a+i.qty,0),cartTotal=()=>cart().reduce((a,i)=>a+i.price*i.qty,0);
function stars(r){const f=Math.round(r);return "★".repeat(f)+"☆".repeat(5-f)}
function addToCart(id,sizeIdx=0,color,qty=1){const p=prod(id);color=color||p[14][0];const price=priceFor(p,sizeIdx);const c=cart();const ex=c.find(i=>i.id===id&&i.size===p[13][sizeIdx]&&i.color===color);if(ex)ex.qty+=qty;else c.push({id,size:p[13][sizeIdx],color,qty,price});store.set("cart",c);renderCart();toast(p[1]+" added to your basket 🌿")}
function toggleWish(id){let w=wish();if(w.includes(id)){w=w.filter(x=>x!==id);toast("Removed from wishlist")}else{w.push(id);toast("Saved to your wishlist 💚")}store.set("wish",w);$$("[data-wish='"+id+"']").forEach(b=>b.classList.toggle("on",w.includes(id)));const wc=$("#wishCount");if(wc)wc.textContent=w.length}
function toggleCompare(id){let c=compare();if(c.includes(id))c=c.filter(x=>x!==id);else{if(c.length>=3){toast("Compare holds up to 3 plants — remove one first");return}c.push(id);toast("Added to compare ("+c.length+"/3)")}store.set("compare",c);const bar=$("#compareBar");if(bar)bar.innerHTML=compareBar()}
function card(p){const w=wish().includes(p[0]);return `<article class="card prod">${p[15]?`<span class="badge">${esc(p[15])}</span>`:""}<button class="heart ${w?"on":""}" data-wish="${p[0]}" data-act="wish" data-id="${p[0]}" aria-label="Wishlist">♥</button>
<a href="product.html?id=${p[0]}"><img class="main" src="images/${p[7]}.jpg" alt="${esc(p[1])}"></a><div class="pad">
<div class="small muted">${esc(p[2])}</div><h3><a href="product.html?id=${p[0]}" style="color:var(--ink)">${esc(p[1])}</a></h3>
<div><span class="stars">${stars(p[5])}</span> <span class="small muted">${p[5]} (${p[6].toLocaleString()} reviews)</span></div>
<div class="tags"><span class="tag">☀ ${esc(p[9])} light</span><span class="tag">💧 ${esc(p[10])} water</span><span class="tag">${esc(p[11])}</span>${p[12]?'<span class="tag terra">🐾 Pet-safe</span>':""}</div>
<div><span class="price">${money(p[3])}</span>${p[4]?`<span class="old">${money(p[4])}</span>`:""}</div>
<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn small" data-act="add" data-id="${p[0]}">Add to basket</button>
<button class="btn small ghost" data-act="compare" data-id="${p[0]}">Compare</button></div></div></article>`}
function compareBar(){const c=compare();if(!c.length)return"";return `<div class="notice" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><b>Comparing:</b> ${c.map(id=>esc(prod(id)[1])).join(" · ")} <button class="btn small" data-act="show-compare">View comparison</button> <button class="btn small ghost" data-act="clear-compare">Clear</button></div>`}
function header(page){const u=me();const links=[["index","Home"],["shop","Shop"],["finder","Plant Finder"],["care","Care Guides"],["workshops","Workshops"],["subscriptions","Sprout Club"],["about","About"],["contact","Contact"],["faq","FAQ"]];
return `<div class="topbar">🌱 Free delivery over $60 · 30-day Happy Plant Guarantee · Code SPROUT10 for 10% off</div>
<header class="site"><div class="wrap"><div class="nav">
<a class="logo" href="index.html"><span class="leaf">🌿</span><span>GreenSprout<small>Plant Nursery & Garden Shop</small></span></a>
<nav class="main">${links.map(l=>`<a href="${l[0]}.html" class="${page===l[0]?"on":""}">${l[1]}</a>`).join("")}</nav>
<div class="hicons">
<button class="iconbtn" data-act="theme" aria-label="Theme">🌙</button>
<a class="iconbtn" href="dashboard.html#wishlist" aria-label="Wishlist">♥<span class="count" id="wishCount">${wish().length}</span></a>
<button class="iconbtn" data-act="cart-open" aria-label="Basket">🧺<span class="count" id="cartCount">${cartCount()}</span></button>
${u?`<a class="btn small" href="dashboard.html">Hi, ${esc(u.name.split(" ")[0])}</a>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Join</a>`}
</div></div>
<form class="searchrow" id="headSearch"><input name="q" placeholder="Search monstera, herbs, terracotta, tools…" aria-label="Search"><button class="btn small" type="submit">Search</button></form>
</div></header>`}
function footer(){return `<footer class="site"><div class="wrap"><div class="footgrid">
<div><h3 style="color:#fff">🌿 GreenSprout</h3><p>A family nursery growing healthy plants since 2009. Every plant is hand-checked, acclimatised indoors and shipped with a care card matched to your light.</p><p>📍 14 Fern Hollow Lane, Portland, OR<br>📞 (503) 555-0148<br>✉️ hello@greensprout.shop</p></div>
<div><h3 style="color:#fff">Shop</h3><ul>${CATS.map(c=>`<li><a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a></li>`).join("")}</ul></div>
<div><h3 style="color:#fff">Grow with us</h3><ul><li><a href="finder.html">Plant Finder quiz</a></li><li><a href="care.html">Care guides & watering tool</a></li><li><a href="workshops.html">Workshops & plant clinic</a></li><li><a href="subscriptions.html">Sprout Club subscriptions</a></li><li><a href="dashboard.html">My plants journal</a></li></ul></div>
<div><h3 style="color:#fff">Help</h3><ul><li><a href="faq.html">FAQ & delivery</a></li><li><a href="contact.html">Contact us</a></li><li><a href="about.html">Our nursery</a></li><li><a href="login.html">Log in</a></li><li><a href="signup.html">Create account</a></li></ul></div>
</div><hr style="border-color:rgba(255,255,255,.25)"><p class="small">© ${new Date().getFullYear()} GreenSprout Nursery. Grown with patience in Portland, Oregon. 30-day Happy Plant Guarantee on every plant.</p></div></footer>
<div class="scrim" id="scrim" data-act="cart-close"></div>
<aside class="drawer" id="drawer" aria-label="Basket"><header><h3 style="margin:0">🧺 Your basket</h3><button class="iconbtn" data-act="cart-close">✕</button></header>
<div class="items" id="cartItems"></div><footer id="cartFoot"></footer></aside>
<div class="modal" id="modal"><div class="box" id="modalBox"></div></div>`}
function renderCart(){const c=cart();const cc=$("#cartCount");if(cc)cc.textContent=cartCount();
const box=$("#cartItems"),foot=$("#cartFoot");if(!box)return;
if(!c.length){box.innerHTML=`<div class="center" style="padding:40px 0"><div style="font-size:3rem">🪴</div><p>Your basket is empty — every jungle starts with one plant.</p><a class="btn" href="shop.html">Browse plants</a></div>`;foot.innerHTML="";return}
box.innerHTML=c.map((i,idx)=>{const p=prod(i.id);return `<div class="cartline"><img src="images/${p[7]}.jpg" alt=""><div><b>${esc(p[1])}</b><div class="small muted">${esc(i.size)} · ${esc(i.color)}</div>
<span class="qty"><button data-act="qty" data-i="${idx}" data-d="-1">−</button>${i.qty}<button data-act="qty" data-i="${idx}" data-d="1">+</button></span>
<button class="btn small ghost" data-act="remove" data-i="${idx}">Remove</button></div><b>${money(i.price*i.qty)}</b></div>`}).join("");
const t=cartTotal(),ship=t>=60?0:6.95;
foot.innerHTML=`<p>Subtotal <b style="float:right">${money(t)}</b><br>Delivery <b style="float:right">${ship?money(ship):"FREE"}</b></p>
${ship?`<p class="small muted">Add ${money(60-t)} more for free delivery.</p>`:`<p class="small" style="color:var(--good)">✓ Free delivery unlocked</p>`}
<a class="btn block" href="checkout.html">Go to checkout</a><button class="btn block ghost" data-act="cart-close" style="margin-top:8px">Keep browsing</button>`}
function shell(page,html){document.documentElement.dataset.theme=store.get("theme","light");$("#app").innerHTML=header(page)+"<main>"+html+"</main>"+footer();renderCart()}
function fieldErr(id,msg){const e=$("#e_"+id);if(e){e.textContent=msg;e.classList.add("show")}const f=$("#f_"+id);if(f)f.focus();return false}
function clearErrs(){$$(".err").forEach(e=>e.classList.remove("show"))}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/* ---------- HOME ---------- */
function pageIndex(){const best=[...P].sort((a,b)=>b[6]-a[6]).slice(0,8);const u=me();
let rec="";if(u){const picks=P.filter(p=>(u.light==="Low"?p[9]==="Low"||p[9]==="Medium":true)&&(u.level==="Beginner"?p[11]==="Easy":true)&&p[2].includes("Plants")||p[2]==="Succulents & Cacti").slice(0,4);
rec=`<section class="block wrap"><div class="sec-head"><div><div class="eyebrow">Picked for your home</div><h2>For ${esc(u.name.split(" ")[0])}'s ${esc((u.light||"bright").toLowerCase())} light</h2></div><a class="btn ghost" href="finder.html">Retake the Plant Finder</a></div><div class="grid g4">${picks.map(card).join("")}</div></section>`}
shell("index",`
<section class="wrap hero"><div><div class="eyebrow">🌿 Portland's neighbourhood nursery</div>
<h1>Plants that arrive happy — and stay that way.</h1>
<p style="font-size:1.12rem">Every GreenSprout plant is grown or acclimatised in our own greenhouse, hand-checked leaf by leaf, and shipped with a care card matched to your light. Not sure where to start? Answer five questions and we will match you.</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="shop.html">Shop plants</a><a class="btn terra" href="finder.html">🌱 Take the Plant Finder quiz</a></div>
<div class="stats"><div><b>16 yrs</b><span class="muted">growing locally</span></div><div><b>84,000+</b><span class="muted">plants rehomed</span></div><div><b>4.8 ★</b><span class="muted">12,400 reviews</span></div><div><b>30 days</b><span class="muted">Happy Plant Guarantee</span></div></div></div>
<div class="photo"><img src="images/5858235.jpg" alt="Monstera leaves in bright light"></div></section>
<section class="wrap"><div class="grid g4">${CATS.slice(0,4).map(c=>`<a class="cat-tile" href="shop.html?cat=${encodeURIComponent(c)}"><img src="images/${CATIMG[c]}.jpg" alt="${c}"><span>${c} →</span></a>`).join("")}</div>
<div class="grid g3" style="margin-top:20px">${CATS.slice(4).map(c=>`<a class="cat-tile" href="shop.html?cat=${encodeURIComponent(c)}"><img src="images/${CATIMG[c]}.jpg" alt="${c}"><span>${c} →</span></a>`).join("")}</div></section>
${rec}
<section class="block wrap"><div class="sec-head"><div><div class="eyebrow">Loved by plant parents</div><h2>Bestsellers this season</h2></div><a class="btn ghost" href="shop.html">Shop all ${P.length} products</a></div>
<div class="grid g4">${best.map(card).join("")}</div></section>
<section class="wrap"><div class="strip"><div class="grid g2" style="align-items:center"><div><div class="eyebrow" style="color:#ffd9c4">Sprout Club</div><h2>A new plant on your doorstep, every month</h2>
<p>From $24/month. Tell us your light and experience; we choose plants that will genuinely thrive in your home — never repeats, pause or cancel anytime.</p>
<a class="btn terra" href="subscriptions.html">See club plans</a></div>
<img src="images/4503273.jpg" alt="Herb plants in terracotta pots" style="border-radius:160px 160px 22px 22px;height:320px;width:100%;object-fit:cover"></div></div></section>
<section class="block wrap"><div class="grid g3">
<div class="card"><img src="images/4751975.jpg" style="height:200px;width:100%;object-fit:cover" alt="Potting a peace lily"><div class="pad"><h3>🩺 Plant Clinic</h3><p class="muted">Yellow leaves? Mystery spots? Bring your plant (or a photo) and our growers will write a recovery plan.</p><a class="btn small" href="workshops.html">Book a clinic slot</a></div></div>
<div class="card"><img src="images/1108572.jpg" style="height:200px;width:100%;object-fit:cover" alt="Terrarium"><div class="pad"><h3>🎨 Workshops</h3><p class="muted">Repotting, terrariums, propagation parties and herb gardens — small groups, all materials included.</p><a class="btn small" href="workshops.html">See workshop dates</a></div></div>
<div class="card"><img src="images/4750270.jpg" style="height:200px;width:100%;object-fit:cover" alt="Watering plants"><div class="pad"><h3>💧 Watering tool</h3><p class="muted">Generate a watering schedule for your plant, light and season — and save it to your plant journal.</p><a class="btn small" href="care.html">Build my schedule</a></div></div>
</div></section>
<section class="wrap"><div class="grid g3">${REVIEWS.slice(0,3).map(r=>`<div class="card"><div class="pad"><div class="stars">${stars(r[1])}</div><p>“${r[2]}”</p><b>${r[0]}</b> <span class="muted small">· Verified buyer</span></div></div>`).join("")}</div></section>
<section class="block wrap"><div class="card"><div class="pad" style="text-align:center;padding:36px"><h2>🌱 The Sunday Sprout letter</h2>
<p class="muted">One short email a week: seasonal care reminders, new arrivals and 10% off your first order.</p>
<form id="newsForm" style="display:flex;gap:8px;max-width:520px;margin:16px auto 0"><input id="f_news" type="email" placeholder="you@example.com"><button class="btn" type="submit">Subscribe</button></form>
<div class="err" id="e_news"></div><div id="newsOk"></div></div></div></section>`);
$("#newsForm").onsubmit=e=>{e.preventDefault();clearErrs();const v=$("#f_news").value.trim();if(!emailOk(v))return fieldErr("news","Please enter a valid email address.");
const n=store.get("newsletter",[]);if(!n.includes(v))n.push(v);store.set("newsletter",n);
$("#newsOk").innerHTML=`<div class="success" style="margin-top:14px">Welcome to the greenhouse! Your 10% code is <b>SPROUT10</b> — use it at checkout.</div>`;toast("Subscribed 🌿")}}
/* ---------- SHOP ---------- */
function pageShop(){const q=new URLSearchParams(location.search);
shell("shop",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">The greenhouse shelves</div><h1>Shop plants & garden goods</h1>
<p class="muted">${P.length} products, hand-checked before dispatch. Filter by the light you actually have — we will never sell you a plant your home cannot support.</p>
<div id="compareBar">${compareBar()}</div>
<div class="filters">
<div><label>Search</label><input id="fltQ" value="${esc(q.get("q")||"")}" placeholder="Monstera, basil, pot…"></div>
<div><label>Category</label><select id="fltCat"><option value="">All categories</option>${CATS.map(c=>`<option ${q.get("cat")===c?"selected":""}>${c}</option>`).join("")}</select></div>
<div><label>Light</label><select id="fltLight"><option value="">Any light</option>${["Low","Medium","Bright","Direct"].map(l=>`<option>${l}</option>`).join("")}</select></div>
<div><label>Difficulty</label><select id="fltDiff"><option value="">Any level</option>${["Easy","Moderate","Advanced"].map(l=>`<option>${l}</option>`).join("")}</select></div>
<div><label>Max price</label><select id="fltPrice"><option value="999">Any price</option><option value="20">Under $20</option><option value="35">Under $35</option><option value="60">Under $60</option></select></div>
<div><label>Sort by</label><select id="fltSort"><option value="pop">Most loved</option><option value="priceAsc">Price: low to high</option><option value="priceDesc">Price: high to low</option><option value="rating">Highest rated</option><option value="name">Name A–Z</option></select></div>
<label class="checkrow" style="align-self:end;padding-bottom:10px"><input type="checkbox" id="fltPet"> 🐾 Pet-safe only</label>
<label class="checkrow" style="align-self:end;padding-bottom:10px"><input type="checkbox" id="fltSale"> On sale</label>
</div><p id="shopCount" class="muted"></p><div class="grid g4" id="shopGrid"></div></section>`);
function draw(){const s=$("#fltQ").value.toLowerCase(),cat=$("#fltCat").value,li=$("#fltLight").value,di=$("#fltDiff").value,mp=+$("#fltPrice").value,pet=$("#fltPet").checked,sale=$("#fltSale").checked,sort=$("#fltSort").value;
let list=P.filter(p=>(!s||(p[1]+" "+p[2]+" "+p[8]).toLowerCase().includes(s))&&(!cat||p[2]===cat)&&(!li||p[9]===li||p[9]==="Any")&&(!di||p[11]===di)&&p[3]<=mp&&(!pet||p[12])&&(!sale||p[4]));
if(sort==="priceAsc")list.sort((a,b)=>a[3]-b[3]);else if(sort==="priceDesc")list.sort((a,b)=>b[3]-a[3]);else if(sort==="rating")list.sort((a,b)=>b[5]-a[5]);else if(sort==="name")list.sort((a,b)=>a[1].localeCompare(b[1]));else list.sort((a,b)=>b[6]-a[6]);
$("#shopCount").textContent=list.length+" product"+(list.length===1?"":"s")+" found";
$("#shopGrid").innerHTML=list.length?list.map(card).join(""):`<div class="notice" style="grid-column:1/-1">No plants match those filters yet. <button class="btn small ghost" id="clearFlt">Clear all filters</button></div>`;
const cf=$("#clearFlt");if(cf)cf.onclick=()=>{["fltQ"].forEach(i=>$("#"+i).value="");["fltCat","fltLight","fltDiff"].forEach(i=>$("#"+i).value="");$("#fltPrice").value="999";$("#fltPet").checked=$("#fltSale").checked=false;draw()}}
["fltQ","fltCat","fltLight","fltDiff","fltPrice","fltSort","fltPet","fltSale"].forEach(i=>$("#"+i).addEventListener("input",draw));draw()}
/* ---------- PRODUCT ---------- */
function pageProduct(){const p=prod(new URLSearchParams(location.search).get("id"))||P[0];
const gal=[p[7],CATIMG[p[2]],"6208086","4505168","3097770"].filter((v,i,a)=>a.indexOf(v)===i);
let sizeIdx=0,color=p[14][0],qty=1;
const rel=P.filter(x=>x[2]===p[2]&&x[0]!==p[0]).concat(P.filter(x=>x[2]!==p[2])).slice(0,4);
const eta=new Date(Date.now()+4*864e5).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
shell("shop",`<section class="wrap" style="padding-top:30px"><p class="small"><a href="index.html">Home</a> › <a href="shop.html">Shop</a> › <a href="shop.html?cat=${encodeURIComponent(p[2])}">${esc(p[2])}</a> › ${esc(p[1])}</p>
<div class="two"><div class="gallery"><img class="big" id="galMain" src="images/${gal[0]}.jpg" alt="${esc(p[1])}">
<div class="thumbs">${gal.map((g,i)=>`<img src="images/${g}.jpg" class="${i?"":"on"}" data-gal="${g}" alt="">`).join("")}</div>
<div class="caregrid"><div>☀️<b>${esc(p[9])} light</b><span class="small muted">Light needs</span></div><div>💧<b>${esc(p[10])} water</b><span class="small muted">Watering</span></div><div>🌫️<b>${esc(p[16])}</b><span class="small muted">Humidity</span></div><div>🌡️<b>${esc(p[17])}</b><span class="small muted">Temperature</span></div></div></div>
<div><div class="eyebrow">${esc(p[2])}</div><h1>${esc(p[1])}</h1>
<div><span class="stars">${stars(p[5])}</span> <b>${p[5]}</b> <span class="muted">· ${p[6].toLocaleString()} reviews · ${esc(p[11])} care</span></div>
<p style="font-size:1.05rem">${esc(p[8])}</p>
<div class="tags"><span class="tag">${p[12]?"🐾 Pet-safe — non-toxic to cats & dogs":"⚠ Keep away from nibbling pets"}</span><span class="tag">🌿 Greenhouse-grown</span><span class="tag terra">30-day Happy Plant Guarantee</span></div>
<label>Pot size</label><div class="optrow" id="sizeRow">${p[13].map((s,i)=>`<button class="opt ${i?"":"on"}" data-size="${i}">${esc(s)}${SIZE_ADD[i]?" +"+money(SIZE_ADD[i]):""}</button>`).join("")}</div>
<label>Planter colour</label><div class="optrow" id="colorRow">${p[14].map((c,i)=>`<button class="opt ${i?"":"on"}" data-color="${esc(c)}">${esc(c)}</button>`).join("")}</div>
<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="price" id="pPrice" style="font-size:1.7rem">${money(p[3])}</span>${p[4]?`<span class="old">${money(p[4])}</span><span class="tag terra">Save ${money(p[4]-p[3])}</span>`:""}
<span class="qty"><button id="qMinus">−</button><b id="qVal">1</b><button id="qPlus">+</button></span></div>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin:18px 0"><button class="btn" id="buyBtn">🧺 Add to basket</button>
<button class="btn terra" id="buyNow">Buy now</button>
<button class="btn ghost" data-act="wish" data-id="${p[0]}" data-wish="${p[0]}">♥ Wishlist</button>
<button class="btn ghost" data-act="compare" data-id="${p[0]}">Compare</button></div>
<div class="notice">🚚 Order today, arrives by <b>${eta}</b>. Plants ship Mon–Wed in insulated, plastic-free packaging so they never sit in a cold depot over the weekend.</div>
<h3 style="margin-top:22px">Care notes from our growers</h3><p>${esc(p[18])}</p>
<p class="muted">Light: ${esc(p[9])} · Water: ${esc(p[10])} · Difficulty: ${esc(p[11])} · Humidity: ${esc(p[16])} · Temperature: ${esc(p[17])}. A printed care card matched to your home light is included in the box.</p>
</div></div>
<section class="block"><h2>Grower reviews</h2>${REVIEWS.map(r=>`<div class="review"><span class="stars">${stars(r[1])}</span> <b>${r[0]}</b> <span class="muted small">Verified buyer</span><p>${r[2]}</p></div>`).join("")}</section>
<section class="block"><div class="sec-head"><h2>You may also love</h2><a class="btn ghost" href="shop.html?cat=${encodeURIComponent(p[2])}">More ${esc(p[2])}</a></div>
<div class="grid g4">${rel.map(card).join("")}</div></section></section>`);
const upd=()=>{$("#pPrice").textContent=money(priceFor(p,sizeIdx)*qty);$("#qVal").textContent=qty};
$$("#sizeRow .opt").forEach(b=>b.onclick=()=>{sizeIdx=+b.dataset.size;$$("#sizeRow .opt").forEach(x=>x.classList.toggle("on",x===b));upd()});
$$("#colorRow .opt").forEach(b=>b.onclick=()=>{color=b.dataset.color;$$("#colorRow .opt").forEach(x=>x.classList.toggle("on",x===b))});
$("#qMinus").onclick=()=>{qty=Math.max(1,qty-1);upd()};$("#qPlus").onclick=()=>{qty=Math.min(20,qty+1);upd()};
$$("[data-gal]").forEach(t=>t.onclick=()=>{$("#galMain").src="images/"+t.dataset.gal+".jpg";$$("[data-gal]").forEach(x=>x.classList.toggle("on",x===t))});
$("#buyBtn").onclick=()=>addToCart(p[0],sizeIdx,color,qty);
$("#buyNow").onclick=()=>{addToCart(p[0],sizeIdx,color,qty);location.href="checkout.html"}}
/* ---------- FINDER ---------- */
const QUIZ=[
["How much light does your spot get?",[["Low","🌑 Low — a few metres from a window, or north-facing"],["Medium","🌤️ Medium — bright room, no direct sun on leaves"],["Bright","☀️ Bright — direct sun for a few hours"],["Direct","🔥 Blazing — south windowsill / full outdoor sun"]]],
["How often will you realistically water?",[["Low","🏜️ Rarely — every 2–3 weeks suits me"],["Moderate","💧 Weekly-ish is fine"],["Frequent","🚿 I love a daily plant ritual"]]],
["Your plant experience?",[["Easy","🌱 Beginner — keep it forgiving"],["Moderate","🪴 Some experience"],["Advanced","🌳 Confident grower, bring the challenge"]]],
["Any pets at home?",[["pet","🐾 Yes — must be pet-safe"],["nopet","No pets / plants out of reach"]]],
["What are you dreaming of?",[["Indoor Plants","🏠 A leafy indoor companion"],["Succulents & Cacti","🌵 A sculptural succulent"],["Outdoor & Garden","🌸 Garden colour"],["Herbs & Edibles","🍅 Something I can eat"]]]];
function pageFinder(){let step=0;const ans={};
shell("finder",`<section class="wrap" style="padding-top:34px;max-width:860px"><div class="eyebrow">Plant Finder</div><h1>Find your perfect plant in five questions</h1>
<p class="muted">We score every plant in the nursery against your light, watering habits, experience and pets — honestly. A plant that would struggle in your home scores low, however pretty it is.</p>
<div class="meter" style="margin:20px 0"><i id="quizBar" style="width:0%"></i></div><div id="quizBox"></div></section>`);
function draw(){const box=$("#quizBox");$("#quizBar").style.width=(step/QUIZ.length*100)+"%";
if(step<QUIZ.length){const[q,opts]=QUIZ[step];box.innerHTML=`<h2>${step+1}. ${q}</h2>${opts.map(o=>`<button class="quizopt" data-v="${o[0]}">${o[1]}</button>`).join("")}
${step?'<button class="btn ghost" id="quizBack">← Back</button>':""}`;
$$(".quizopt").forEach(b=>b.onclick=()=>{ans[step]=b.dataset.v;step++;draw()});
const bk=$("#quizBack");if(bk)bk.onclick=()=>{step--;draw()};return}
$("#quizBar").style.width="100%";
const scored=P.filter(p=>!["Pots & Planters","Soil & Care","Tools & Kits"].includes(p[2])).map(p=>{let s=0,max=0;
const lightRank={Low:0,Medium:1,Bright:2,Direct:3,Any:1};max+=40;s+=40-Math.abs(lightRank[p[9]]-lightRank[ans[0]])*13;
max+=25;s+=p[10]===ans[1]?25:(p[10]==="Moderate"||ans[1]==="Moderate")?14:5;
max+=20;s+=p[11]===ans[2]?20:(ans[2]==="Advanced"||p[11]==="Easy")?13:6;
max+=10;s+=ans[3]==="pet"?(p[12]?10:-30):10;
max+=15;s+=p[2]===ans[4]?15:4;
return{p,pct:Math.max(35,Math.min(99,Math.round(s/max*100)))}}).sort((a,b)=>b.pct-a.pct).slice(0,6);
store.set("finder",{ans,at:Date.now()});
box.innerHTML=`<div class="success"><h2 style="margin:0">🌿 Your top matches</h2><p>Scored for ${esc(ans[0].toLowerCase())} light, ${esc(ans[1].toLowerCase())} watering${ans[3]==="pet"?", pet-safe only":""}.</p></div>
<div class="grid g3" style="margin-top:20px">${scored.map(({p,pct})=>`<div><div class="pill" style="margin-bottom:8px">✓ ${pct}% match</div><div class="meter" style="margin-bottom:12px"><i style="width:${pct}%"></i></div>${card(p)}</div>`).join("")}</div>
<div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><button class="btn ghost" id="quizAgain">↺ Retake quiz</button><a class="btn" href="subscriptions.html">Get matched plants monthly</a><a class="btn terra" href="shop.html">Browse everything</a></div>`;
$("#quizAgain").onclick=()=>{step=0;draw()}}
draw()}
/* ---------- CARE ---------- */
function pageCare(){shell("care",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">Care guides & tools</div><h1>Keep them thriving</h1>
<p class="muted">The same guidance our growers give at the potting bench — plus a watering schedule generator you can save to your plant journal.</p>
<div class="grid g3">${GUIDES.map((g,i)=>`<article class="card"><img src="images/${g[1]}.jpg" style="height:190px;width:100%;object-fit:cover" alt=""><div class="pad"><h3>${g[0]}</h3><p class="muted">${g[2]}</p><button class="btn small ghost" data-guide="${i}">Read guide</button></div></article>`).join("")}</div>
<section class="block"><div class="two"><div class="card"><div class="pad"><h2>💧 Watering schedule generator</h2>
<form id="waterForm"><div class="field"><label>Plant type</label><select id="wType"><option value="tropical">Tropical foliage (monstera, pothos)</option><option value="succulent">Succulent / cactus</option><option value="fern">Fern / peace lily</option><option value="herb">Herbs</option><option value="outdoor">Outdoor shrubs & roses</option></select></div>
<div class="field"><label>Light in its spot</label><select id="wLight"><option>Low</option><option selected>Medium</option><option>Bright</option><option>Direct</option></select></div>
<div class="field"><label>Season</label><select id="wSeason"><option>Spring</option><option>Summer</option><option>Autumn</option><option>Winter</option></select></div>
<div class="field"><label>Pot size</label><select id="wPot"><option value="small">Small (4 in)</option><option value="med" selected>Medium (6 in)</option><option value="large">Large (10 in+)</option></select></div>
<button class="btn block" type="submit">Generate my schedule</button></form><div id="waterOut"></div></div></div>
<div class="card"><div class="pad"><h2>☀️ Light checker</h2><p class="muted">Tell us about the spot; we will grade the light and suggest what will love it there.</p>
<form id="lightForm"><div class="field"><label>Window direction</label><select id="lDir"><option value="north">North</option><option value="east">East</option><option value="west">West</option><option value="south">South</option></select></div>
<div class="field"><label>Distance from window</label><select id="lDist"><option value="0">Right on the sill</option><option value="1">Within 1 metre</option><option value="2">1–2 metres away</option><option value="3">Across the room</option></select></div>
<div class="field"><label>Obstructions</label><select id="lObs"><option value="0">None — open sky</option><option value="1">Sheer curtain / some trees</option><option value="2">Buildings or dense trees</option></select></div>
<button class="btn block terra" type="submit">Check my light</button></form><div id="lightOut"></div></div></div></div></section>
<div class="strip"><h2>Still worried about a plant?</h2><p>Bring it to the Plant Clinic — diagnosis, a written recovery plan and honest advice, even if the answer is “let it go and start again”.</p><a class="btn terra" href="workshops.html">Book the plant clinic</a></div>
</section>`);
$$("[data-guide]").forEach(b=>b.onclick=()=>{const g=GUIDES[+b.dataset.guide];openModal(`<img src="images/${g[1]}.jpg" style="width:100%;height:240px;object-fit:cover;border-radius:16px"><h2>${g[0]}</h2><p>${g[2]}</p>
<p><b>The nursery routine:</b> check before you act — soil moisture two knuckles deep, light at leaf level, roots at the drainage hole. Change one thing at a time and give the plant two weeks to respond; plants communicate slowly and honestly.</p>
<p><b>Golden rules:</b> drainage holes always; empty saucers after 20 minutes; rotate a quarter turn weekly; feed only while actively growing; quarantine new arrivals for a fortnight.</p>
<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="shop.html">Shop plants</a><a class="btn ghost" href="workshops.html">Ask at the plant clinic</a><button class="btn ghost" data-act="modal-close">Close</button></div>`)});
$("#waterForm").onsubmit=e=>{e.preventDefault();const type=$("#wType").value,light=$("#wLight").value,season=$("#wSeason").value,pot=$("#wPot").value;
const base={tropical:8,succulent:18,fern:5,herb:4,outdoor:7}[type];
let days=base*(light==="Direct"?.7:light==="Bright"?.85:light==="Low"?1.35:1)*(season==="Summer"?.75:season==="Winter"?1.6:season==="Autumn"?1.25:1)*(pot==="small"?.8:pot==="large"?1.3:1);
days=Math.max(2,Math.round(days));const amount={small:"250 ml",med:"500 ml",large:"1 litre"}[pot];
const next=new Date(Date.now()+days*864e5).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
const label=$("#wType").selectedOptions[0].textContent;
$("#waterOut").innerHTML=`<div class="success" style="margin-top:16px"><h3>💧 Water every ${days} days</h3>
<p>For a ${esc(label.toLowerCase())} in ${esc(light.toLowerCase())} light during ${esc(season.toLowerCase())}: about <b>${amount}</b> each time, until water runs from the drainage hole. Always check soil first — if it is still moist two knuckles deep, wait two more days. Next watering: <b>${next}</b>.</p>
<button class="btn small" id="saveSched">Save to my plant journal</button></div>`;
$("#saveSched").onclick=()=>{const s=store.get("schedules",[]);s.push({label,light,season,days,amount,next,at:Date.now()});store.set("schedules",s);toast("Schedule saved — see it in your dashboard 🌿")}};
$("#lightForm").onsubmit=e=>{e.preventDefault();let score={north:1,east:2,west:2,south:3}[$("#lDir").value]- +$("#lDist").value*.7- +$("#lObs").value*.6;
const grade=score>=2.4?["Direct / blazing","Succulents, cacti, herbs and crotons will colour up beautifully here."]:score>=1.6?["Bright","Monstera, fiddle leaf fig and most flowering plants will thrive."]:score>=.8?["Medium","Pothos, hoya, peace lily and ferns are perfect for this spot."]:["Low","Snake plant, ZZ plant and pothos will cope; rotate them toward brighter light monthly."];
const picks=P.filter(p=>p[9]===grade[0].split(" ")[0]).slice(0,3);
$("#lightOut").innerHTML=`<div class="success" style="margin-top:16px"><h3>☀️ Your light: ${grade[0]}</h3><p>${grade[1]}</p>
${picks.map(p=>`<p>🌿 <a href="product.html?id=${p[0]}"><b>${esc(p[1])}</b></a> — ${money(p[3])}</p>`).join("")}
<a class="btn small" href="finder.html">Match me properly with the quiz</a></div>`}}
function openModal(html){$("#modalBox").innerHTML=html;$("#modal").classList.add("open")}

/* ---------- WORKSHOPS ---------- */
function wsDates(seed){const out=[];const base=new Date();base.setDate(base.getDate()+((6-base.getDay()+7)%7||7));
for(let i=0;i<4;i++){const d=new Date(base);d.setDate(d.getDate()+i*7+seed%3);out.push(d)}return out}
function pageWorkshops(){const bookings=store.get("bookings",[]);
shell("workshops",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">Workshops & plant clinic</div><h1>Learn at the potting bench</h1>
<p class="muted">Small groups in our Portland greenhouse. All materials, plants and refreshments included — you leave with something green and the confidence to keep it alive.</p>
<div class="grid g3">${WORKSHOPS.map(w=>{const taken=bookings.filter(b=>b.ws===w[0]).reduce((a,b)=>a+b.seats,0);
return `<article class="card"><img src="images/${w[3]}.jpg" style="height:200px;width:100%;object-fit:cover" alt=""><div class="pad">
<h3>${w[1]}</h3><p class="muted">${w[2]}</p><p><span class="price">${money(w[4])}</span> <span class="muted">per person · ${w[5]} seats per session</span></p>
<button class="btn block" data-book="${w[0]}">Book a seat</button></div></article>`}).join("")}</div>
${bookings.length?`<section class="block"><h2>Your bookings</h2><div class="card"><div class="pad"><table><tr><th>Workshop</th><th>Date</th><th>Seats</th><th>Name</th><th></th></tr>
${bookings.map((b,i)=>`<tr><td>${esc(b.title)}</td><td>${esc(b.date)} · ${esc(b.time)}</td><td>${b.seats}</td><td>${esc(b.name)}</td><td><button class="btn small ghost" data-cancel-book="${i}">Cancel</button></td></tr>`).join("")}</table></div></div></section>`:""}
</section>`);
$$("[data-cancel-book]").forEach(b=>b.onclick=()=>{const bk=store.get("bookings",[]);bk.splice(+b.dataset.cancelBook,1);store.set("bookings",bk);toast("Booking cancelled — refund on its way");pageWorkshops()});
$$("[data-book]").forEach(b=>b.onclick=()=>{const w=WORKSHOPS.find(x=>x[0]===+b.dataset.book);const u=me();
const dates=wsDates(w[0]).map(d=>d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}));
openModal(`<h2>${w[1]}</h2><p class="muted">${w[2]}</p><form id="bookForm">
<div class="field"><label>Date</label><select id="bDate">${dates.map(d=>`<option>${d}</option>`).join("")}</select></div>
<div class="field"><label>Time</label><select id="bTime"><option>10:00 AM</option><option>1:00 PM</option><option>4:00 PM</option><option>6:30 PM</option></select></div>
<div class="field"><label>Seats</label><select id="bSeats">${[1,2,3,4].map(n=>`<option value="${n}">${n} seat${n>1?"s":""} — ${money(w[4]*n)}</option>`).join("")}</select></div>
<div class="field"><label>Your name</label><input id="f_bname" value="${u?esc(u.name):""}" placeholder="Full name"><div class="err" id="e_bname"></div></div>
<div class="field"><label>Email for confirmation</label><input id="f_bemail" type="email" value="${u?esc(u.email):""}" placeholder="you@example.com"><div class="err" id="e_bemail"></div></div>
<div class="field"><label>Anything we should know? (plant symptoms, access needs…)</label><textarea id="bNotes" rows="2"></textarea></div>
<button class="btn block" type="submit">Confirm booking — <span id="bTotal">${money(w[4])}</span></button>
<button class="btn block ghost" type="button" data-act="modal-close" style="margin-top:8px">Not yet</button></form>`);
$("#bSeats").onchange=e=>$("#bTotal").textContent=money(w[4]*+e.target.value);
$("#bookForm").onsubmit=e=>{e.preventDefault();clearErrs();
if($("#f_bname").value.trim().length<2)return fieldErr("bname","Please tell us your name.");
if(!emailOk($("#f_bemail").value.trim()))return fieldErr("bemail","Please enter a valid email for your confirmation.");
const bk=store.get("bookings",[]);const ref="GS-W"+Math.random().toString(36).slice(2,8).toUpperCase();
bk.push({ws:w[0],title:w[1],date:$("#bDate").value,time:$("#bTime").value,seats:+$("#bSeats").value,name:$("#f_bname").value.trim(),email:$("#f_bemail").value.trim(),notes:$("#bNotes").value.trim(),ref,total:w[4]*+$("#bSeats").value});
store.set("bookings",bk);
$("#modalBox").innerHTML=`<div class="center"><div style="font-size:3rem">🌿</div><h2>You're booked in!</h2>
<p>${esc(w[1])}<br><b>${esc($("#bDate")?bk[bk.length-1].date:"")} · ${esc(bk[bk.length-1].time)}</b><br>Booking reference <b>${ref}</b></p>
<p class="muted">A confirmation is on its way to ${esc(bk[bk.length-1].email)}. Arrive 10 minutes early — aprons and tea provided.</p>
<button class="btn" data-act="modal-close">Lovely, thanks</button></div>`;toast("Workshop booked 🌿")}})}
/* ---------- SUBSCRIPTIONS ---------- */
function pageSubs(){const subs=store.get("subs",[]);
shell("subscriptions",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">Sprout Club</div><h1>A plant subscription that reads your light</h1>
<p class="muted">Tell us about your home once; every box is chosen for your light, experience and pets. Never a repeat, always greenhouse-healthy, pause or cancel anytime.</p>
<div class="grid g3">${PLANS.map((pl,i)=>`<article class="card plan ${i===1?"pop":""}"><div class="pad">
${i===1?'<span class="badge" style="position:static">Most popular</span>':""}<h2>${pl[1]}</h2><p class="muted">${pl[2]}</p>
<p><span class="price" style="font-size:2rem">${money(pl[3])}</span> <span class="muted">/ delivery</span></p>
<ul>${pl[4].map(f=>`<li>${f}</li>`).join("")}</ul>
<button class="btn block ${i===1?"terra":""}" data-plan="${pl[0]}">Join ${pl[1]}</button></div></article>`).join("")}</div>
${subs.length?`<section class="block"><h2>Your subscriptions</h2><div class="grid g2">${subs.map((s,i)=>`<div class="card"><div class="pad">
<h3>${esc(s.plan)} <span class="tag ${s.status==="Active"?"":"terra"}">${esc(s.status)}</span></h3>
<p class="muted">Every ${s.freq} · ${esc(s.light)} light · ${esc(s.level)} grower${s.pets?" · pet-safe only":""}<br>Next box: <b>${esc(s.next)}</b> · ${money(s.price)} per delivery</p>
<div style="display:flex;gap:8px;flex-wrap:wrap">
${s.status==="Active"?`<button class="btn small ghost" data-sub-act="pause" data-i="${i}">Pause</button><button class="btn small ghost" data-sub-act="skip" data-i="${i}">Skip next box</button>`:`<button class="btn small" data-sub-act="resume" data-i="${i}">Resume</button>`}
<button class="btn small ghost" data-sub-act="cancel" data-i="${i}">Cancel</button></div></div></div>`).join("")}</div></section>`:""}
<section class="block"><div class="grid g3">
<div class="card"><div class="pad"><h3>1 · Tell us your light</h3><p class="muted">Two minutes of questions — or reuse your Plant Finder answers. We match species to your rooms, not the other way round.</p></div></div>
<div class="card"><div class="pad"><h3>2 · We grow & pick</h3><p class="muted">Your plant is hand-picked, health-checked and packed in plastic-free insulation with a care card.</p></div></div>
<div class="card"><div class="pad"><h3>3 · Grow your jungle</h3><p class="muted">Log it in your plant journal, get watering reminders, and swap notes at members' propagation evenings.</p></div></div>
</div></section></section>`);
$$("[data-sub-act]").forEach(b=>b.onclick=()=>{const s=store.get("subs",[]);const it=s[+b.dataset.i];const act=b.dataset.subAct;
if(act==="cancel"){s.splice(+b.dataset.i,1);toast("Subscription cancelled — your plants will miss you")}
else if(act==="pause"){it.status="Paused";toast("Paused. Resume whenever you're ready")}
else if(act==="resume"){it.status="Active";toast("Welcome back 🌿")}
else if(act==="skip"){const d=new Date(it.next);d.setDate(d.getDate()+(it.freq.includes("2 weeks")?14:30));it.next=d.toDateString();toast("Next box skipped to "+it.next)}
store.set("subs",s);pageSubs()});
$$("[data-plan]").forEach(b=>b.onclick=()=>{const pl=PLANS.find(x=>x[0]===+b.dataset.plan);const u=me();
openModal(`<h2>Join ${pl[1]}</h2><form id="subForm">
<div class="field"><label>Delivery frequency</label><select id="sFreq"><option>month</option><option>2 weeks</option><option>2 months</option></select></div>
<div class="field"><label>Light at home</label><select id="sLight">${["Low","Medium","Bright","Direct"].map(l=>`<option ${u&&u.light===l?"selected":""}>${l}</option>`).join("")}</select></div>
<div class="field"><label>Experience</label><select id="sLevel">${["Beginner","Intermediate","Confident"].map(l=>`<option ${u&&u.level===l?"selected":""}>${l}</option>`).join("")}</select></div>
<label class="checkrow" style="margin-bottom:14px"><input type="checkbox" id="sPets"> 🐾 Pet-safe plants only</label>
<div class="field"><label>Email</label><input id="f_semail" type="email" value="${u?esc(u.email):""}" placeholder="you@example.com"><div class="err" id="e_semail"></div></div>
<div class="notice" id="sCalc"></div>
<button class="btn block" type="submit" style="margin-top:14px">Start my subscription</button>
<button class="btn block ghost" type="button" data-act="modal-close" style="margin-top:8px">Maybe later</button></form>`);
const calc=()=>{const f=$("#sFreq").value;const perYear=f==="2 weeks"?26:f==="month"?12:6;
$("#sCalc").innerHTML=`<b>${money(pl[3])}</b> per delivery · about <b>${money(pl[3]*perYear)}</b> a year · free delivery · pause, skip or cancel anytime. First box ships within 5 days.`};
$("#sFreq").onchange=calc;calc();
$("#subForm").onsubmit=e=>{e.preventDefault();clearErrs();if(!emailOk($("#f_semail").value.trim()))return fieldErr("semail","Please enter a valid email.");
const s=store.get("subs",[]);const next=new Date(Date.now()+5*864e5).toDateString();
s.push({plan:pl[1],price:pl[3],freq:$("#sFreq").value,light:$("#sLight").value,level:$("#sLevel").value,pets:$("#sPets").checked,email:$("#f_semail").value.trim(),status:"Active",next});
store.set("subs",s);$("#modalBox").innerHTML=`<div class="center"><div style="font-size:3rem">🌱</div><h2>Welcome to ${pl[1]}!</h2>
<p>Your first box arrives around <b>${next}</b>, chosen for ${esc($("#sLight")?s[s.length-1].light.toLowerCase():"")} light. Manage it anytime below or in your dashboard.</p>
<button class="btn" data-act="modal-close">Wonderful</button></div>`;toast("Subscription started 🌿");
$("#modal").addEventListener("click",function h(e){if(e.target.id==="modal"||e.target.dataset.act==="modal-close"){pageSubs();$("#modal").removeEventListener("click",h)}});}})}
/* ---------- CHECKOUT ---------- */
const luhn=n=>{let s=0,alt=false;for(let i=n.length-1;i>=0;i--){let d=+n[i];if(alt){d*=2;if(d>9)d-=9}s+=d;alt=!alt}return n.length>=13&&s%10===0};
function pageCheckout(){const c=cart();const u=me();
if(!c.length){shell("shop",`<section class="wrap center" style="padding:70px 18px"><div style="font-size:3.4rem">🪴</div><h1>Your basket is empty</h1><p class="muted">Every jungle starts with a single plant.</p><a class="btn" href="shop.html">Browse the greenhouse</a></section>`);return}
let promo=store.get("promo",null);
shell("shop",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">Checkout</div><h1>Almost growing</h1>
<div class="two"><form id="coForm" novalidate>
<div class="card"><div class="pad"><h3>📦 Delivery details</h3>
<div class="grid g2"><div class="field"><label>Full name</label><input id="f_name" value="${u?esc(u.name):""}" placeholder="Jordan Ellis"><div class="err" id="e_name"></div></div>
<div class="field"><label>Email</label><input id="f_email" type="email" value="${u?esc(u.email):""}" placeholder="you@example.com"><div class="err" id="e_email"></div></div></div>
<div class="field"><label>Street address</label><input id="f_addr" placeholder="128 Willow Street, Apt 4"><div class="err" id="e_addr"></div></div>
<div class="grid g3"><div class="field"><label>City</label><input id="f_city" placeholder="Portland"><div class="err" id="e_city"></div></div>
<div class="field"><label>State</label><input id="f_state" placeholder="OR"><div class="err" id="e_state"></div></div>
<div class="field"><label>ZIP code</label><input id="f_zip" placeholder="97205"><div class="err" id="e_zip"></div></div></div>
<div class="field"><label>Preferred delivery date</label><input id="f_date" type="date"><div class="err" id="e_date"></div></div>
<label class="checkrow"><input type="checkbox" id="giftWrap"> 🎁 Gift wrap + handwritten care card (+$4.95)</label>
<div class="field" id="giftMsgWrap" style="display:none;margin-top:10px"><label>Gift message</label><textarea id="giftMsg" rows="2" placeholder="Happy housewarming! Water when the top soil dries…"></textarea></div>
</div></div>
<div class="card" style="margin-top:20px"><div class="pad"><h3>💳 Payment</h3>
<div class="field"><label>Card number</label><input id="f_card" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19"><div class="err" id="e_card"></div></div>
<div class="grid g2"><div class="field"><label>Expiry (MM/YY)</label><input id="f_exp" placeholder="12/28" maxlength="5"><div class="err" id="e_exp"></div></div>
<div class="field"><label>CVC</label><input id="f_cvc" inputmode="numeric" placeholder="123" maxlength="4"><div class="err" id="e_cvc"></div></div></div>
<p class="small muted">🔒 Payments are processed securely. Card details are never stored on this device.</p>
<button class="btn block terra" type="submit" id="payBtn">Pay now</button></div></div></form>
<aside><div class="card"><div class="pad"><h3>🧺 Order summary</h3>
${c.map(i=>{const p=prod(i.id);return `<div class="cartline"><img src="images/${p[7]}.jpg" alt=""><div><b>${esc(p[1])}</b><div class="small muted">${esc(i.size)} · ${esc(i.color)} × ${i.qty}</div></div><b>${money(i.price*i.qty)}</b></div>`}).join("")}
<div style="display:flex;gap:8px;margin:16px 0"><input id="promoIn" placeholder="Promo code (try SPROUT10)"><button class="btn small ghost" type="button" id="promoBtn">Apply</button></div>
<div id="promoMsg"></div><div id="totals"></div>
<p class="small muted">🌱 Earn 1 SproutPoint per $1 spent. 100 points = $5 off a future order.</p>
</div></div></aside></div></section>`);
const minD=new Date(Date.now()+3*864e5);$("#f_date").min=minD.toISOString().slice(0,10);$("#f_date").value=minD.toISOString().slice(0,10);
function totals(){const sub=cartTotal();let disc=0,ship=sub>=60?0:6.95;
if(promo==="SPROUT10")disc=sub*.10;else if(promo==="GREEN15")disc=sub>=75?sub*.15:0;else if(promo==="FREESHIP")ship=0;
const gift=$("#giftWrap").checked?4.95:0;const tax=(sub-disc)*.07;const total=sub-disc+ship+gift+tax;
$("#totals").innerHTML=`<p>Subtotal <b style="float:right">${money(sub)}</b><br>
${disc?`Promo (${promo}) <b style="float:right;color:var(--good)">−${money(disc)}</b><br>`:""}
Delivery <b style="float:right">${ship?money(ship):"FREE"}</b><br>
${gift?`Gift wrap <b style="float:right">${money(gift)}</b><br>`:""}
Tax (7%) <b style="float:right">${money(tax)}</b></p><hr style="border-color:var(--line)">
<p style="font-size:1.15rem">Total <b style="float:right">${money(total)}</b></p>`;
$("#payBtn").textContent="Pay "+money(total);return{total,disc,ship}}
totals();
$("#giftWrap").onchange=e=>{$("#giftMsgWrap").style.display=e.target.checked?"block":"none";totals()};
$("#promoBtn").onclick=()=>{const code=$("#promoIn").value.trim().toUpperCase();const sub=cartTotal();
if(["SPROUT10","GREEN15","FREESHIP"].includes(code)){if(code==="GREEN15"&&sub<75){$("#promoMsg").innerHTML=`<div class="notice">GREEN15 needs a $75 subtotal — you are at ${money(sub)}.</div>`;return}
promo=code;store.set("promo",code);$("#promoMsg").innerHTML=`<div class="success">✓ ${code} applied.</div>`;toast("Promo applied 🌿")}
else{$("#promoMsg").innerHTML=`<div class="notice">That code doesn't look right. Try SPROUT10.</div>`}
totals()};
$("#f_card").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim()});
$("#f_exp").addEventListener("input",e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);e.target.value=v.length>2?v.slice(0,2)+"/"+v.slice(2):v});
$("#coForm").onsubmit=e=>{e.preventDefault();clearErrs();
if($("#f_name").value.trim().length<2)return fieldErr("name","Please enter your full name.");
if(!emailOk($("#f_email").value.trim()))return fieldErr("email","Please enter a valid email.");
if($("#f_addr").value.trim().length<6)return fieldErr("addr","Please enter your street address.");
if($("#f_city").value.trim().length<2)return fieldErr("city","Please enter your city.");
if($("#f_state").value.trim().length<2)return fieldErr("state","Please enter your state.");
if(!/^\d{5}(-\d{4})?$/.test($("#f_zip").value.trim()))return fieldErr("zip","Enter a valid ZIP code, e.g. 97205.");
if(!$("#f_date").value||new Date($("#f_date").value)<new Date(minD.toDateString()))return fieldErr("date","Choose a delivery date at least 3 days ahead so plants travel safely.");
const card=$("#f_card").value.replace(/\s/g,"");if(!luhn(card))return fieldErr("card","That card number doesn't look valid — please check it.");
const exp=$("#f_exp").value;const m=exp.match(/^(\d{2})\/(\d{2})$/);
if(!m||+m[1]<1||+m[1]>12||new Date(2000+ +m[2],+m[1])<new Date())return fieldErr("exp","Enter a future expiry date as MM/YY.");
if(!/^\d{3,4}$/.test($("#f_cvc").value.trim()))return fieldErr("cvc","Enter the 3–4 digit CVC.");
const{total}=totals();const orderNo="GS-"+Math.random().toString(36).slice(2,8).toUpperCase();
const points=Math.floor(total);const orders=store.get("orders",[]);
orders.unshift({no:orderNo,items:cart(),total,points,date:new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),delivery:$("#f_date").value,gift:$("#giftWrap").checked});
store.set("orders",orders);store.set("points",store.get("points",0)+points);
const addrs=store.get("addresses",[]);const addr={name:$("#f_name").value.trim(),line:$("#f_addr").value.trim(),city:$("#f_city").value.trim(),state:$("#f_state").value.trim(),zip:$("#f_zip").value.trim()};
if(!addrs.some(a=>a.line===addr.line&&a.zip===addr.zip))addrs.push(addr);store.set("addresses",addrs);
store.set("cart",[]);store.set("promo",null);
shell("shop",`<section class="wrap center" style="padding:60px 18px;max-width:720px"><div style="font-size:3.6rem">🌿</div>
<h1>Order confirmed — thank you!</h1><p>Order <b>${orderNo}</b> · ${money(total)} · arriving around <b>${esc($("#f_date")?orders[0].delivery:"")}</b></p>
<div class="success"><b>+${points} SproutPoints</b> added to your account (balance: ${store.get("points",0)} points). Your plants will be hand-checked, watered and packed the morning they ship, each with its care card.</div>
<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px"><a class="btn" href="dashboard.html">View my orders</a><a class="btn ghost" href="care.html">Read care guides</a><a class="btn terra" href="shop.html">Keep shopping</a></div></section>`)}}
/* ---------- AUTH ---------- */
function authShell(title,sub,form){shell("login",`<section class="wrap" style="padding:44px 18px;max-width:560px">
<div class="card"><div class="pad" style="padding:34px"><div class="center"><div style="font-size:2.6rem">🌿</div><h1 style="font-size:2rem">${title}</h1><p class="muted">${sub}</p></div>${form}</div></div></section>`)}
function pageLogin(){if(me()){location.href="dashboard.html";return}
authShell("Welcome back","Your plants missed you.",`<form id="loginForm">
<div class="field"><label>Email</label><input id="f_email" type="email" placeholder="you@example.com"><div class="err" id="e_email"></div></div>
<div class="field"><label>Password</label><input id="f_pw" type="password" placeholder="Your password"><div class="err" id="e_pw"></div></div>
<button class="btn block" type="submit">Log in</button></form>
<p class="center"><a href="forgot.html">Forgot your password?</a> · New here? <a href="signup.html">Create an account</a></p>`);
$("#loginForm").onsubmit=e=>{e.preventDefault();clearErrs();const em=$("#f_email").value.trim().toLowerCase();
if(!emailOk(em))return fieldErr("email","Please enter a valid email.");
const u=users().find(x=>x.email===em);
if(!u)return fieldErr("email","No account with that email yet — create one below.");
if(u.hash!==hashPw(u.salt,$("#f_pw").value))return fieldErr("pw","That password doesn't match. Try again or reset it.");
store.set("session",em);toast("Welcome back, "+u.name.split(" ")[0]+" 🌿");location.href="dashboard.html"}}
function pageSignup(){if(me()){location.href="dashboard.html";return}
authShell("Join GreenSprout","Tell us about your home and we will only recommend plants that will thrive there.",`<form id="suForm">
<div class="field"><label>Full name</label><input id="f_name" placeholder="Jordan Ellis"><div class="err" id="e_name"></div></div>
<div class="field"><label>Email</label><input id="f_email" type="email" placeholder="you@example.com"><div class="err" id="e_email"></div></div>
<div class="field"><label>Password (8+ characters)</label><input id="f_pw" type="password" placeholder="Choose a password"><div class="err" id="e_pw"></div></div>
<div class="grid g2"><div class="field"><label>Experience level</label><select id="suLevel"><option>Beginner</option><option>Intermediate</option><option>Confident</option></select></div>
<div class="field"><label>Light at home</label><select id="suLight"><option>Low</option><option selected>Medium</option><option>Bright</option><option>Direct</option></select></div></div>
<label class="checkrow" style="margin-bottom:14px"><input type="checkbox" id="suPets"> 🐾 I have pets — flag pet-safe plants for me</label>
<button class="btn block" type="submit">Create my account</button></form>
<p class="center">Already growing with us? <a href="login.html">Log in</a></p>
<p class="small muted center">Your password is stored only as a salted hash in this browser and is never sent anywhere.</p>`);
$("#suForm").onsubmit=e=>{e.preventDefault();clearErrs();const em=$("#f_email").value.trim().toLowerCase();
if($("#f_name").value.trim().length<2)return fieldErr("name","Please enter your name.");
if(!emailOk(em))return fieldErr("email","Please enter a valid email.");
if(users().some(x=>x.email===em))return fieldErr("email","That email already has an account — log in instead.");
if($("#f_pw").value.length<8)return fieldErr("pw","Use at least 8 characters.");
const salt=Math.random().toString(36).slice(2,12);
const us=users();us.push({name:$("#f_name").value.trim(),email:em,salt,hash:hashPw(salt,$("#f_pw").value),level:$("#suLevel").value,light:$("#suLight").value,pets:$("#suPets").checked,joined:new Date().toLocaleDateString("en-US",{month:"long",year:"numeric"})});
store.set("users",us);store.set("session",em);store.set("points",store.get("points",0)+50);
toast("Welcome to GreenSprout 🌿 +50 SproutPoints");location.href="dashboard.html"}}
function pageForgot(){authShell("Reset your password","We will show a reset code here to verify it's you.",`<form id="fgForm">
<div class="field"><label>Account email</label><input id="f_email" type="email" placeholder="you@example.com"><div class="err" id="e_email"></div></div>
<button class="btn block" type="submit">Send reset code</button></form><div id="fgStep2"></div>
<p class="center"><a href="login.html">Back to log in</a></p>`);
$("#fgForm").onsubmit=e=>{e.preventDefault();clearErrs();const em=$("#f_email").value.trim().toLowerCase();
if(!emailOk(em))return fieldErr("email","Please enter a valid email.");
if(!users().some(x=>x.email===em))return fieldErr("email","No account with that email.");
const code=String(Math.floor(100000+Math.random()*900000));store.set("reset",{email:em,code});
$("#fgStep2").innerHTML=`<div class="notice" style="margin:16px 0">Your reset code is <b style="font-size:1.3rem">${code}</b> (shown here for this device).</div>
<form id="fgForm2"><div class="field"><label>Reset code</label><input id="f_code" inputmode="numeric" placeholder="6-digit code"><div class="err" id="e_code"></div></div>
<div class="field"><label>New password (8+ characters)</label><input id="f_pw" type="password"><div class="err" id="e_pw"></div></div>
<button class="btn block terra" type="submit">Set new password</button></form>`;
$("#fgForm2").onsubmit=ev=>{ev.preventDefault();clearErrs();const r=store.get("reset",null);
if(!r||$("#f_code").value.trim()!==r.code)return fieldErr("code","That code doesn't match — check and try again.");
if($("#f_pw").value.length<8)return fieldErr("pw","Use at least 8 characters.");
const us=users();const u=us.find(x=>x.email===r.email);u.salt=Math.random().toString(36).slice(2,12);u.hash=hashPw(u.salt,$("#f_pw").value);
store.set("users",us);store.set("reset",null);toast("Password updated — log in with your new one 🌿");location.href="login.html"}}}

/* ---------- DASHBOARD ---------- */
function pageDashboard(){const u=me();
if(!u){shell("login",`<section class="wrap center" style="padding:70px 18px"><div style="font-size:3.4rem">🌿</div><h1>Your greenhouse dashboard</h1>
<p class="muted">Log in to see your orders, plant journal, watering schedules, subscriptions and SproutPoints.</p>
<div style="display:flex;gap:10px;justify-content:center"><a class="btn" href="login.html">Log in</a><a class="btn terra" href="signup.html">Create account</a></div></section>`);return}
const orders=store.get("orders",[]),subs=store.get("subs",[]),bookings=store.get("bookings",[]),
scheds=store.get("schedules",[]),journal=store.get("journal",[]),pts=store.get("points",0),addrs=store.get("addresses",[]);
const tier=pts>=1000?["Canopy","🌳"]:pts>=500?["Sapling","🌿"]:pts>=200?["Sprout","🌱"]:["Seed","🌰"];
const nextTier=pts>=1000?null:pts>=500?1000:pts>=200?500:200;
let tab=(location.hash||"#overview").slice(1);
shell("dashboard",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">My greenhouse</div>
<h1>Hello, ${esc(u.name.split(" ")[0])} 🌿</h1>
<p class="muted">${esc(u.level)} grower · ${esc(u.light)} light at home${u.pets?" · pet-safe picks on":""} · member since ${esc(u.joined||"2026")}</p>
<div class="tabs">${[["overview","Overview"],["orders","Orders"],["journal","My plants journal"],["wishlist","Wishlist"],["subs","Subscriptions & bookings"],["addresses","Addresses"],["profile","Profile"]].map(t=>`<button class="tab ${tab===t[0]?"on":""}" data-tab="${t[0]}">${t[1]}</button>`).join("")}
<button class="tab" data-act="logout">Log out</button></div><div id="dashBody"></div></section>`);
function draw(){$$("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));const B=$("#dashBody");
if(tab==="overview"){const picks=P.filter(p=>(u.level==="Beginner"?p[11]==="Easy":true)&&(!u.pets||p[12])&&["Indoor Plants","Succulents & Cacti","Herbs & Edibles"].includes(p[2])).slice(0,4);
B.innerHTML=`<div class="grid g4">
<div class="card"><div class="pad"><h3>${tier[1]} ${tier[0]} tier</h3><p><span class="price" style="font-size:1.8rem">${pts}</span> SproutPoints</p>
${nextTier?`<div class="meter"><i style="width:${Math.min(100,pts/nextTier*100)}%"></i></div><p class="small muted">${nextTier-pts} points to the next tier · 100 pts = $5 off</p>`:`<p class="small muted">Top tier — free express delivery on every order.</p>`}</div></div>
<div class="card"><div class="pad"><h3>📦 Orders</h3><p><span class="price" style="font-size:1.8rem">${orders.length}</span></p><button class="btn small ghost" data-goto="orders">View orders</button></div></div>
<div class="card"><div class="pad"><h3>🪴 My plants</h3><p><span class="price" style="font-size:1.8rem">${journal.length}</span></p><button class="btn small ghost" data-goto="journal">Open journal</button></div></div>
<div class="card"><div class="pad"><h3>💧 Schedules</h3><p><span class="price" style="font-size:1.8rem">${scheds.length}</span></p><a class="btn small ghost" href="care.html">New schedule</a></div></div></div>
<h2 style="margin-top:30px">Picked for your ${esc(u.light.toLowerCase())} light</h2><div class="grid g4">${picks.map(card).join("")}</div>`}
else if(tab==="orders"){B.innerHTML=orders.length?orders.map((o,i)=>`<div class="card" style="margin-bottom:16px"><div class="pad">
<h3>Order ${esc(o.no)} <span class="tag">Confirmed</span></h3><p class="muted">Placed ${esc(o.date)} · delivery around ${esc(o.delivery)} · ${money(o.total)} · +${o.points} SproutPoints</p>
<table>${o.items.map(it=>{const p=prod(it.id);return `<tr><td><a href="product.html?id=${p[0]}">${esc(p[1])}</a></td><td>${esc(it.size)} · ${esc(it.color)}</td><td>× ${it.qty}</td><td>${money(it.price*it.qty)}</td></tr>`}).join("")}</table>
<button class="btn small" data-reorder="${i}" style="margin-top:12px">↺ Reorder everything</button></div></div>`).join("")
:`<div class="notice">No orders yet. <a href="shop.html">Browse the greenhouse →</a></div>`;
$$("[data-reorder]").forEach(b=>b.onclick=()=>{orders[+b.dataset.reorder].items.forEach(it=>{const p=prod(it.id);addToCart(it.id,Math.max(0,p[13].indexOf(it.size)),it.color,it.qty)});toast("Everything added back to your basket 🧺")})}
else if(tab==="journal"){B.innerHTML=`<div class="two"><div>
<h2>My plants</h2>${journal.length?journal.map((j,i)=>`<div class="card" style="margin-bottom:14px"><div class="pad">
<h3>🪴 ${esc(j.name)}</h3><p class="muted">Adopted ${esc(j.adopted)} · ${esc(j.spot)}${j.lastWatered?` · last watered ${esc(j.lastWatered)}`:""}</p>
${j.logs&&j.logs.length?`<p class="small">${j.logs.slice(-3).map(l=>esc(l)).join("<br>")}</p>`:""}
<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-water="${i}">💧 Log watering</button>
<button class="btn small ghost" data-feed="${i}">🌿 Log feeding</button>
<button class="btn small ghost" data-delplant="${i}">Remove</button></div></div></div>`).join("")
:`<div class="notice">Your journal is empty. Add your first plant — bought here or anywhere — and track watering and growth.</div>`}
<h2 style="margin-top:26px">Saved watering schedules</h2>
${scheds.length?scheds.map((s,i)=>`<div class="card" style="margin-bottom:12px"><div class="pad"><b>${esc(s.label)}</b>
<p class="muted">Every ${s.days} days · ${esc(s.amount)} · ${esc(s.light)} light · ${esc(s.season)} · next: ${esc(s.next)}</p>
<button class="btn small ghost" data-delsched="${i}">Delete schedule</button></div></div>`).join("")
:`<p class="muted">None yet — <a href="care.html">generate one with the watering tool</a>.</p>`}
</div><div class="card"><div class="pad"><h3>Add a plant to your journal</h3><form id="plantForm">
<div class="field"><label>Plant name</label><input id="f_pname" placeholder="Monstera 'Monty'"><div class="err" id="e_pname"></div></div>
<div class="field"><label>Where does it live?</label><input id="f_pspot" placeholder="Bright living-room corner"></div>
<div class="field"><label>Adopted on</label><input id="f_pdate" type="date"></div>
<button class="btn block" type="submit">Add plant 🪴</button></form></div></div></div>`;
$("#f_pdate").value=new Date().toISOString().slice(0,10);
$("#plantForm").onsubmit=e=>{e.preventDefault();clearErrs();if($("#f_pname").value.trim().length<2)return fieldErr("pname","Give your plant a name.");
const j=store.get("journal",[]);j.push({name:$("#f_pname").value.trim(),spot:$("#f_pspot").value.trim()||"At home",adopted:$("#f_pdate").value,logs:[]});
store.set("journal",j);toast("Plant added to your journal 🪴");pageDashboard()};
const log=(i,what)=>{const j=store.get("journal",[]);const today=new Date().toLocaleDateString("en-US",{month:"short",day:"numeric"});
j[i].logs=j[i].logs||[];j[i].logs.push(today+" — "+what);if(what==="Watered")j[i].lastWatered=today;store.set("journal",j);toast(what+" logged 💧");pageDashboard()};
$$("[data-water]").forEach(b=>b.onclick=()=>log(+b.dataset.water,"Watered"));
$$("[data-feed]").forEach(b=>b.onclick=()=>log(+b.dataset.feed,"Fed with liquid fertiliser"));
$$("[data-delplant]").forEach(b=>b.onclick=()=>{const j=store.get("journal",[]);j.splice(+b.dataset.delplant,1);store.set("journal",j);pageDashboard()});
$$("[data-delsched]").forEach(b=>b.onclick=()=>{const s=store.get("schedules",[]);s.splice(+b.dataset.delsched,1);store.set("schedules",s);pageDashboard()})}
else if(tab==="wishlist"){const w=wish().map(prod).filter(Boolean);
B.innerHTML=w.length?`<div class="grid g4">${w.map(card).join("")}</div>`:`<div class="notice">Nothing saved yet — tap ♥ on any plant to keep it here. <a href="shop.html">Browse plants →</a></div>`}
else if(tab==="subs"){B.innerHTML=`<h2>Subscriptions</h2>
${subs.length?subs.map(s=>`<div class="card" style="margin-bottom:12px"><div class="pad"><h3>${esc(s.plan)} <span class="tag">${esc(s.status)}</span></h3>
<p class="muted">Every ${esc(s.freq)} · next box ${esc(s.next)} · ${money(s.price)} per delivery</p>
<a class="btn small ghost" href="subscriptions.html">Manage subscription</a></div></div>`).join(""):`<p class="muted">No subscription yet. <a href="subscriptions.html">Join Sprout Club →</a></p>`}
<h2 style="margin-top:26px">Workshop bookings</h2>
${bookings.length?`<div class="card"><div class="pad"><table><tr><th>Workshop</th><th>When</th><th>Seats</th><th>Reference</th></tr>
${bookings.map(b=>`<tr><td>${esc(b.title)}</td><td>${esc(b.date)} · ${esc(b.time)}</td><td>${b.seats}</td><td>${esc(b.ref)}</td></tr>`).join("")}</table></div></div>`
:`<p class="muted">No bookings yet. <a href="workshops.html">See workshops →</a></p>`}`}
else if(tab==="addresses"){B.innerHTML=`<div class="grid g2">${addrs.map((a,i)=>`<div class="card"><div class="pad"><h3>📍 ${esc(a.name)}</h3>
<p>${esc(a.line)}<br>${esc(a.city)}, ${esc(a.state)} ${esc(a.zip)}</p>
<button class="btn small ghost" data-deladdr="${i}">Remove</button></div></div>`).join("")}</div>
<div class="card" style="margin-top:18px;max-width:560px"><div class="pad"><h3>Add an address</h3><form id="addrForm">
<div class="field"><label>Name</label><input id="f_aname" placeholder="Jordan Ellis"><div class="err" id="e_aname"></div></div>
<div class="field"><label>Street address</label><input id="f_aline" placeholder="128 Willow Street"><div class="err" id="e_aline"></div></div>
<div class="grid g3"><div class="field"><label>City</label><input id="f_acity"><div class="err" id="e_acity"></div></div>
<div class="field"><label>State</label><input id="f_astate"><div class="err" id="e_astate"></div></div>
<div class="field"><label>ZIP</label><input id="f_azip"><div class="err" id="e_azip"></div></div></div>
<button class="btn" type="submit">Save address</button></form></div></div>`;
$$("[data-deladdr]").forEach(b=>b.onclick=()=>{const a=store.get("addresses",[]);a.splice(+b.dataset.deladdr,1);store.set("addresses",a);pageDashboard()});
$("#addrForm").onsubmit=e=>{e.preventDefault();clearErrs();
if($("#f_aname").value.trim().length<2)return fieldErr("aname","Enter a name.");
if($("#f_aline").value.trim().length<6)return fieldErr("aline","Enter the street address.");
if($("#f_acity").value.trim().length<2)return fieldErr("acity","Enter the city.");
if($("#f_astate").value.trim().length<2)return fieldErr("astate","Enter the state.");
if(!/^\d{5}$/.test($("#f_azip").value.trim()))return fieldErr("azip","Enter a 5-digit ZIP.");
const a=store.get("addresses",[]);a.push({name:$("#f_aname").value.trim(),line:$("#f_aline").value.trim(),city:$("#f_acity").value.trim(),state:$("#f_astate").value.trim(),zip:$("#f_azip").value.trim()});
store.set("addresses",a);toast("Address saved 📍");pageDashboard()}}
else if(tab==="profile"){B.innerHTML=`<div class="card" style="max-width:560px"><div class="pad"><h3>Profile & growing preferences</h3><form id="profForm">
<div class="field"><label>Name</label><input id="f_pname2" value="${esc(u.name)}"><div class="err" id="e_pname2"></div></div>
<div class="field"><label>Email</label><input value="${esc(u.email)}" disabled></div>
<div class="grid g2"><div class="field"><label>Experience</label><select id="pLevel">${["Beginner","Intermediate","Confident"].map(l=>`<option ${u.level===l?"selected":""}>${l}</option>`).join("")}</select></div>
<div class="field"><label>Light at home</label><select id="pLight">${["Low","Medium","Bright","Direct"].map(l=>`<option ${u.light===l?"selected":""}>${l}</option>`).join("")}</select></div></div>
<label class="checkrow" style="margin-bottom:14px"><input type="checkbox" id="pPets" ${u.pets?"checked":""}> 🐾 Pet-safe picks</label>
<button class="btn" type="submit">Save preferences</button></form>
<hr style="border-color:var(--line)"><p class="muted">${tier[1]} <b>${tier[0]} tier</b> · ${pts} SproutPoints · member since ${esc(u.joined||"2026")}</p>
<button class="btn ghost" data-act="logout">Log out</button></div></div>`;
$("#profForm").onsubmit=e=>{e.preventDefault();clearErrs();if($("#f_pname2").value.trim().length<2)return fieldErr("pname2","Enter your name.");
const us=users();const meU=us.find(x=>x.email===u.email);meU.name=$("#f_pname2").value.trim();meU.level=$("#pLevel").value;meU.light=$("#pLight").value;meU.pets=$("#pPets").checked;
store.set("users",us);toast("Preferences saved 🌿");pageDashboard()}}
$$("[data-goto]").forEach(b=>b.onclick=()=>{tab=b.dataset.goto;location.hash=tab;draw()})}
$$("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;location.hash=tab;draw()});draw()}
/* ---------- STATIC PAGES ---------- */
function pageAbout(){shell("about",`<section class="wrap" style="padding-top:34px"><div class="hero" style="padding-top:10px">
<div><div class="eyebrow">Our nursery</div><h1>Three generations of green thumbs</h1>
<p>GreenSprout began in 2009 as a market stall run by Rosa Alvarez, who believed nobody has a “black thumb” — only the wrong plant for their light. Today our Portland greenhouse grows and acclimatises every plant we ship, and Rosa's rule still runs the place: <b>we would rather talk you out of a plant than sell you one that will struggle.</b></p>
<div class="stats"><div><b>16 yrs</b><span class="muted">growing</span></div><div><b>84,000+</b><span class="muted">plants rehomed</span></div><div><b>14</b><span class="muted">growers & teachers</span></div></div>
<div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><a class="btn" href="workshops.html">Visit a workshop</a><a class="btn ghost" href="contact.html">Find the nursery</a></div></div>
<div class="photo"><img src="images/4750265.jpg" alt="Grower in the greenhouse"></div></div>
<div class="grid g3">
<div class="card"><img src="images/1072824.jpg" style="height:200px;width:100%;object-fit:cover" alt="Seedling in hand"><div class="pad"><h3>🌱 Grown, not warehoused</h3><p class="muted">Plants live in real light and real seasons here, so they arrive already used to home conditions — no greenhouse-to-dark-corner shock.</p></div></div>
<div class="card"><img src="images/6231995.jpg" style="height:200px;width:100%;object-fit:cover" alt="Healthy roots"><div class="pad"><h3>🪴 Roots checked by hand</h3><p class="muted">Every plant is unpotted, root-checked and pest-inspected before it ships. If we wouldn't put it on our own sill, it doesn't leave.</p></div></div>
<div class="card"><img src="images/4505168.jpg" style="height:200px;width:100%;object-fit:cover" alt="Repotting"><div class="pad"><h3>🩺 Support for life</h3><p class="muted">Free plant-clinic advice for every plant we have ever sold. Send a photo, get a grower's honest answer within a day.</p></div></div></div>
<section class="block"><div class="strip"><h2>The 30-day Happy Plant Guarantee</h2><p>If your plant arrives damaged or declines within 30 days despite following its care card, we replace it or refund you — your choice, no interrogation. Plants are living things; occasionally one struggles, and that should be our problem, not yours.</p>
<a class="btn terra" href="shop.html">Shop with confidence</a></div></section></section>`)}
function pageContact(){shell("contact",`<section class="wrap" style="padding-top:34px"><div class="eyebrow">Contact</div><h1>Talk to a grower</h1>
<div class="two"><div class="card"><div class="pad"><h3>Send us a message</h3><form id="ctForm">
<div class="grid g2"><div class="field"><label>Your name</label><input id="f_cname" placeholder="Jordan Ellis"><div class="err" id="e_cname"></div></div>
<div class="field"><label>Email</label><input id="f_cemail" type="email" placeholder="you@example.com"><div class="err" id="e_cemail"></div></div></div>
<div class="field"><label>Topic</label><select id="cTopic"><option>Plant health advice</option><option>Order & delivery</option><option>Workshops & clinic</option><option>Sprout Club subscription</option><option>Something else</option></select></div>
<div class="field"><label>Message</label><textarea id="f_cmsg" rows="5" placeholder="Tell us about your plant, its light and watering — photos help, describe what you see."></textarea><div class="err" id="e_cmsg"></div></div>
<button class="btn block" type="submit">Send message</button></form><div id="ctOk"></div></div></div>
<div><div class="card"><img src="images/4503827.jpg" style="height:220px;width:100%;object-fit:cover" alt="Nursery shelves"><div class="pad">
<h3>📍 Visit the nursery</h3><p>14 Fern Hollow Lane<br>Portland, OR 97205<br>📞 (503) 555-0148<br>✉️ hello@greensprout.shop</p>
<p><b>Opening hours</b><br>Mon–Sat 9am–6pm<br>Sunday 10am–4pm<br><span class="muted">Plant clinic drop-ins every Saturday, 10am–2pm.</span></p></div></div>
<div class="notice" style="margin-top:16px">🩺 <b>Sick plant?</b> For the fastest diagnosis, book a <a href="workshops.html">plant clinic slot</a> and bring the plant or clear photos of leaves, stems and soil.</div>
</div></div></section>`);
$("#ctForm").onsubmit=e=>{e.preventDefault();clearErrs();
if($("#f_cname").value.trim().length<2)return fieldErr("cname","Please tell us your name.");
if(!emailOk($("#f_cemail").value.trim()))return fieldErr("cemail","Please enter a valid email so we can reply.");
if($("#f_cmsg").value.trim().length<10)return fieldErr("cmsg","Tell us a little more (10+ characters).");
const msgs=store.get("messages",[]);msgs.push({name:$("#f_cname").value.trim(),email:$("#f_cemail").value.trim(),topic:$("#cTopic").value,msg:$("#f_cmsg").value.trim(),at:Date.now()});
store.set("messages",msgs);
$("#ctOk").innerHTML=`<div class="success" style="margin-top:16px">🌿 Message received, ${esc($("#f_cname").value.trim().split(" ")[0])}. A grower will reply to ${esc($("#f_cemail").value.trim())} within one working day.</div>`;
e.target.reset();toast("Message sent 🌿")}}
function pageFaq(){const faqs=[
["How are plants shipped?","Plants ship Monday to Wednesday in insulated, plastic-free packaging with the soil secured and leaves protected, so they never spend a weekend in a cold depot. Delivery takes 2–4 working days; you choose a preferred date at checkout."],
["What is the Happy Plant Guarantee?","If a plant arrives damaged or declines within 30 days while following its care card, we replace it or refund you — your choice. Send a photo to hello@greensprout.shop and we will sort it out."],
["I'm a beginner. Where do I start?","Take the Plant Finder quiz — it scores plants against your actual light and watering habits. Golden pothos, snake plant and haworthia forgive almost everything."],
["Are your plants pet-safe?","Pet-safe plants are flagged with a 🐾 badge everywhere, and the shop and Plant Finder can filter to pet-safe only. Hoya, haworthia, echeveria, herbs and marigolds are non-toxic choices."],
["How does Sprout Club work?","Choose a plan and frequency; we pick plants matched to your light, experience and pets, never repeating. Pause, skip or cancel anytime from your dashboard or the subscriptions page."],
["Can I change or cancel a workshop booking?","Yes — cancel from the workshops page or your dashboard up to 48 hours before the session for a full refund. Inside 48 hours we will happily move you to another date."],
["What do SproutPoints do?","You earn 1 point per $1 spent, 50 for joining. 100 points = $5 off. Tiers (Seed, Sprout, Sapling, Canopy) unlock free delivery and workshop seats."],
["Do you deliver outside the US?","We currently ship within the contiguous US. Plants are living things and long customs delays are unkind to them; we would rather say no than ship a plant that arrives struggling."]];
shell("faq",`<section class="wrap" style="padding-top:34px;max-width:860px"><div class="eyebrow">Help centre</div><h1>Frequently asked questions</h1>
${faqs.map((f,i)=>`<div class="acc ${i?"":"open"}"><button data-acc>${f[0]}<span>＋</span></button><div class="body"><p>${f[1]}</p></div></div>`).join("")}
<div class="notice" style="margin-top:20px">Still stuck? <a href="contact.html">Message a grower</a> or book the <a href="workshops.html">plant clinic</a>.</div></section>`);
$$("[data-acc]").forEach(b=>b.onclick=()=>{const a=b.parentElement;const open=a.classList.contains("open");
$$(".acc").forEach(x=>x.classList.remove("open"));if(!open)a.classList.add("open")})}
/* ---------- GLOBAL ---------- */
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act;
if(act==="add")addToCart(+b.dataset.id);
else if(act==="wish")toggleWish(+b.dataset.id);
else if(act==="compare")toggleCompare(+b.dataset.id);
else if(act==="clear-compare"){store.set("compare",[]);const bar=$("#compareBar");if(bar)bar.innerHTML=""}
else if(act==="show-compare"){const c=compare().map(prod);
openModal(`<h2>Compare plants</h2><table><tr><th></th>${c.map(p=>`<th>${esc(p[1])}</th>`).join("")}</tr>
<tr><td></td>${c.map(p=>`<td><img src="images/${p[7]}.jpg" style="width:130px;height:100px;object-fit:cover;border-radius:14px"></td>`).join("")}</tr>
${[["Price",p=>money(p[3])],["Category",p=>p[2]],["Light",p=>p[9]],["Water",p=>p[10]],["Difficulty",p=>p[11]],["Pet-safe",p=>p[12]?"Yes 🐾":"No"],["Rating",p=>p[5]+" ★ ("+p[6].toLocaleString()+")"],["Humidity",p=>p[16]],["Temperature",p=>p[17]]].map(r=>`<tr><td><b>${r[0]}</b></td>${c.map(p=>`<td>${esc(r[1](p))}</td>`).join("")}</tr>`).join("")}
<tr><td></td>${c.map(p=>`<td><button class="btn small" data-act="add" data-id="${p[0]}">Add to basket</button></td>`).join("")}</tr></table>
<button class="btn ghost" data-act="modal-close" style="margin-top:14px">Close</button>`)}
else if(act==="cart-open"){$("#drawer").classList.add("open");$("#scrim").classList.add("open");renderCart()}
else if(act==="cart-close"){$("#drawer").classList.remove("open");$("#scrim").classList.remove("open")}
else if(act==="qty"){const c=cart();c[+b.dataset.i].qty+=+b.dataset.d;if(c[+b.dataset.i].qty<1)c.splice(+b.dataset.i,1);store.set("cart",c);renderCart()}
else if(act==="remove"){const c=cart();c.splice(+b.dataset.i,1);store.set("cart",c);renderCart();toast("Removed from basket")}
else if(act==="theme"){const t=store.get("theme","light")==="light"?"dark":"light";store.set("theme",t);document.documentElement.dataset.theme=t;toast(t==="dark"?"🌙 Evening in the greenhouse":"☀️ Morning light")}
else if(act==="logout"){store.set("session",null);toast("Logged out — see you soon 🌿");location.href="index.html"}
else if(act==="modal-close"){$("#modal").classList.remove("open")}});
document.addEventListener("submit",e=>{if(e.target.id==="headSearch"){e.preventDefault();const q=e.target.q.value.trim();location.href="shop.html"+(q?"?q="+encodeURIComponent(q):"")}});
document.addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("open")});
const PAGES={index:pageIndex,shop:pageShop,product:pageProduct,finder:pageFinder,care:pageCare,workshops:pageWorkshops,subscriptions:pageSubs,checkout:pageCheckout,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,about:pageAbout,contact:pageContact,faq:pageFaq};
(PAGES[document.body.dataset.page]||pageIndex)();
