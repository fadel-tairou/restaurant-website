/* ============ CONFIGURATION (à modifier) ============ */
const CONFIG = {
  name: "RESTO",
  tagline: "Le plaisir de bien manger, tout simplement.",
  whatsapp: "2290199119911", // numéro international sans + ni espaces
  phone: "+229 01 99 11 99 11",
  email: "contact@resto.example",
  address: "Adresse du restaurant, Cotonou (à renseigner)",
  hours: [
    ["Lundi – Vendredi", "11h00 – 23h00"],
    ["Samedi – Dimanche", "12h00 – 00h00"],
  ],
  currency: "FCFA",
  heroImg: "images/image6.jpg",
  social: { instagram: "", facebook: "", tiktok: "" },
};
const CATS = [
  { id: "burgers", label: "Burgers", art: "burger" },
  { id: "poulet", label: "Poulet croustillant", art: "chicken" },
  { id: "tacos", label: "Tacos", art: "taco" },
  { id: "sandwichs", label: "Sandwichs", art: "sandwich" },
  { id: "frites", label: "Frites", art: "fries" },
  { id: "boissons", label: "Boissons", art: "drink" },
  { id: "menus", label: "Menus combinés", art: "burger" },
];
const P = [
  {
    id: "classic",
    img: "images/image8.jpg",
    name: "Urban Classic",
    cat: "burgers",
    price: 2500,
    pop: 1,
    t: "#4a2f12",
    desc: "Steak haché, cheddar, salade, tomate et sauce maison dans un pain brioché.",
  },
  {
    id: "double",
    img: "images/special-combo.png",
    name: "Double Smash",
    cat: "burgers",
    price: 3500,
    pop: 1,
    t: "#4a1f12",
    desc: "Deux steaks smashés, double fromage, oignons grillés et sauce signature.",
  },
  {
    id: "bbq",
    img: "images/food-galler-img-3.jpg",
    name: "Smoky BBQ",
    cat: "burgers",
    price: 3200,
    t: "#3d2410",
    desc: "Steak, oignons croustillants, cheddar et sauce barbecue fumée.",
  },
  {
    id: "crunch",
    img: "images/Poulet_braise_entier.jpg",
    name: "Crunch Chicken",
    cat: "poulet",
    price: 2800,
    pop: 1,
    t: "#4a3410",
    desc: "Filet de poulet pané croustillant, salade et mayonnaise relevée.",
  },
  {
    id: "wings",
    img: "images/food-galler-img-2.jpg",
    name: "Wings x8",
    cat: "poulet",
    price: 3000,
    t: "#4a2a10",
    desc: "Huit ailes de poulet croustillantes, sauce au choix.",
  },
  {
    id: "tenders",
    img: "images/food-galler-img-1.jpg",
    name: "Tenders x5",
    cat: "poulet",
    price: 2700,
    t: "#44300f",
    desc: "Cinq lamelles de poulet panées, servies avec une sauce.",
  },
  {
    id: "tacoxl",
    img: "images/food-galler-img-5.jpg",
    name: "Tacos XL Poulet",
    cat: "tacos",
    price: 3000,
    pop: 1,
    t: "#403a10",
    desc: "Galette grillée, poulet mariné, frites, fromage et sauce.",
  },
  {
    id: "tacobeef",
    img: "images/food-galler-img-6.jpg",
    name: "Tacos Bœuf",
    cat: "tacos",
    price: 3200,
    t: "#3a3010",
    desc: "Viande de bœuf épicée, frites, sauce fromagère.",
  },
  {
    id: "club",
    img: "images/plat1.jpg",
    name: "Club Sandwich",
    cat: "sandwichs",
    price: 2300,
    t: "#3c3012",
    desc: "Pain grillé, poulet, œuf, salade, tomate et mayonnaise.",
  },
  {
    id: "wrap",
    img: "images/plat2.jpg",
    name: "Wrap Crispy",
    cat: "sandwichs",
    price: 2200,
    t: "#33381a",
    desc: "Tortilla, poulet croustillant, crudités et sauce yaourt.",
  },
  {
    id: "fries",
    img: "images/plat3.jpg",
    name: "Frites Maison",
    cat: "frites",
    price: 1000,
    t: "#4a3a10",
    desc: "Frites dorées, salées à la commande.",
  },
  {
    id: "cheesefries",
    img: "images/plat4.jpg",
    name: "Cheese Fries",
    cat: "frites",
    price: 1600,
    t: "#4a3210",
    desc: "Frites nappées de sauce fromagère et oignons frits.",
  },
  {
    id: "soda",
    img: "images/drink1.jpg",
    name: "Soda 33cl",
    cat: "boissons",
    price: 700,
    t: "#3a1a1a",
    desc: "Boisson gazeuse bien fraîche.",
  },
  {
    id: "lemon",
    img: "images/drink2.jpg",
    name: "Limonade maison",
    cat: "boissons",
    price: 1000,
    t: "#3a3a12",
    desc: "Citron pressé, menthe et glaçons.",
  },
  {
    id: "menuclassic",
    img: "images/image7.jpg",
    name: "Menu Urban Classic",
    cat: "menus",
    price: 3800,
    pop: 1,
    t: "#4a3410",
    desc: "Urban Classic + frites + boisson au choix.",
  },
  {
    id: "menucrunch",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85",
    name: "Menu Crunch Chicken",
    cat: "menus",
    price: 4100,
    t: "#4a2f10",
    desc: "Crunch Chicken + frites + boisson au choix.",
  },
  {
    id: "menuduo",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=85",
    name: "Menu Duo",
    cat: "menus",
    price: 7200,
    t: "#4a2a12",
    desc: "Deux burgers, deux frites et deux boissons à partager.",
  },
];
const EX = [
  { id: "cheese", name: "Fromage supplémentaire", price: 300 },
  { id: "bacon", name: "Bacon croustillant", price: 500 },
  { id: "sauce", name: "Sauce supplémentaire", price: 200 },
  { id: "spicy", name: "Version épicée", price: 0 },
];
const exCats = ["burgers", "poulet", "tacos", "sandwichs", "menus"];

/* ============ OUTILS ============ */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const fmt = (n) =>
  n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ") +
  " " +
  CONFIG.currency;
const prod = (id) => P.find((p) => p.id === id),
  cat = (id) => CATS.find((c) => c.id === id);
const ic = (n) => `<i data-lucide="${n}" class="ic" aria-hidden="true"></i>`;
function refreshIcons() {
  if (window.lucide)
    window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
}
function art(k) {
  const a =
    {
      burger:
        '<path d="M18 46a42 30 0 0 1 84 0z" fill="#e8a33d"/><rect x="14" y="48" width="92" height="7" rx="3.5" fill="#6fb33f"/><rect x="16" y="56" width="88" height="6" fill="#ffb703"/><rect x="16" y="62" width="88" height="12" rx="6" fill="#5c3317"/><path d="M18 76h84a10 10 0 0 1-10 11H28a10 10 0 0 1-10-11z" fill="#c97f2a"/><g fill="#fff3c9"><ellipse cx="45" cy="30" rx="3" ry="1.6"/><ellipse cx="62" cy="24" rx="3" ry="1.6"/><ellipse cx="78" cy="31" rx="3" ry="1.6"/></g>',
      chicken:
        '<g transform="rotate(-30 60 45)"><ellipse cx="50" cy="40" rx="30" ry="22" fill="#d98b2b"/><rect x="74" y="36" width="30" height="8" rx="4" fill="#f3e9d2"/><circle cx="106" cy="36" r="5" fill="#f3e9d2"/><circle cx="106" cy="45" r="5" fill="#f3e9d2"/></g>',
      taco: '<path d="M12 70a48 48 0 0 1 96 0z" fill="#f2b84b"/><path d="M22 66a38 36 0 0 1 76 0z" fill="#6fb33f"/><path d="M34 66a26 24 0 0 1 52 0z" fill="#d94f3d"/><path d="M12 70h96" stroke="#c98a22" stroke-width="4"/>',
      sandwich:
        '<path d="M14 40 60 14l46 26v10H14z" fill="#e0a54a"/><rect x="14" y="50" width="92" height="8" fill="#6fb33f"/><rect x="14" y="58" width="92" height="8" fill="#d94f3d"/><rect x="14" y="66" width="92" height="8" fill="#f3e9d2"/><rect x="14" y="74" width="92" height="12" rx="5" fill="#c97f2a"/>',
      fries:
        '<g fill="#ffcf3f"><rect x="34" y="12" width="9" height="46" rx="3" transform="rotate(-10 38 35)"/><rect x="46" y="8" width="9" height="50" rx="3"/><rect x="58" y="10" width="9" height="48" rx="3" transform="rotate(6 62 34)"/><rect x="70" y="14" width="9" height="44" rx="3" transform="rotate(14 74 36)"/></g><path d="M26 48h58l-6 40H32z" fill="#d93a2f"/><rect x="44" y="60" width="22" height="10" rx="3" fill="#ffd9d4" opacity=".9"/>',
      drink:
        '<rect x="62" y="4" width="6" height="26" rx="3" transform="rotate(12 65 17)" fill="#ffb703"/><path d="M34 26h52l-6 60H40z" fill="#e8e1d0"/><path d="M37 44h46l-3 42H40z" fill="#d94f3d"/><rect x="30" y="20" width="60" height="8" rx="4" fill="#ffb703"/>',
    }[k] || "";
  return `<svg viewBox="0 0 120 92" role="img" aria-hidden="true">${a}</svg>`;
}
const pArt = (p) =>
  p.img
    ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" width="600" height="450">`
    : art(cat(p.cat).art);
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ============ PANIER ============ */
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("ub-cart") || "[]").filter((l) =>
    prod(l.id),
  );
} catch (e) {
  cart = [];
}
const save = () => {
  try {
    localStorage.setItem("ub-cart", JSON.stringify(cart));
  } catch (e) {}
};
const unit = (l) =>
  prod(l.id).price +
  l.ex.reduce((s, e) => s + EX.find((x) => x.id === e).price, 0);
const lineTot = (l) => unit(l) * l.qty;
const total = () => cart.reduce((s, l) => s + lineTot(l), 0);
const nbItems = () => cart.reduce((s, l) => s + l.qty, 0);
function updBadge(bump) {
  const c = $("#count");
  c.textContent = nbItems();
  c.dataset.n = nbItems();
  if (bump) {
    c.classList.remove("bump");
    void c.offsetWidth;
    c.classList.add("bump");
  }
}
function add(id, qty = 1, ex = []) {
  ex = [...ex].sort();
  const key = id + ":" + ex.join(",");
  const l = cart.find((x) => x.key === key);
  l ? (l.qty = Math.min(l.qty + qty, 50)) : cart.push({ key, id, qty, ex });
  save();
  updBadge(true);
  toast(prod(id).name + " ajouté au panier");
}
function exLabel(l) {
  return l.ex.length
    ? l.ex.map((e) => EX.find((x) => x.id === e).name).join(", ")
    : "Sans supplément";
}

/* ============ VUES ============ */
const card = (
  p,
) => `<article class="card rv ${p.cat === "menus" ? "combo" : ""}">
 <a class="pic" href="#/produit/${p.id}" style="--t:${p.t}" aria-label="Voir ${esc(p.name)}">${p.pop ? '<span class="tag">Populaire</span>' : ""}${pArt(p)}</a>
 <div class="body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
 <div class="row"><span class="price">${fmt(p.price)}</span>
 <button class="btn sm" data-quick="${p.id}" aria-label="Ajouter ${esc(p.name)} au panier">${ic("plus")}Ajouter</button></div></div></article>`;

function home() {
  return `
<section class="hero"><div class="wrap"><div>
 <span class="eyebrow">Cuisine généreuse & conviviale</span>
 <h1>Le plaisir de <span>bien manger.</span></h1>
 <p class="lead">Des recettes savoureuses, des produits choisis et une cuisine préparée avec passion. Découvrez notre carte et partagez un bon moment chez nous.</p>
 <div class="cta"><a class="btn" href="#/menu">Découvrir le menu ${ic("arrow-right")}</a><a class="btn ghost" href="#/reservation">Réserver votre table</a></div>
 <div class="stats"><div><b>${P.length}</b><span>produits au menu</span></div><div><b>3 min</b><span>pour commander</span></div><div><b>7j/7</b><span>ouvert</span></div></div>
</div><div class="heroart" aria-hidden="true">${CONFIG.heroImg ? `<img src="${esc(CONFIG.heroImg)}" alt="" width="600" height="600">` : art("burger")}</div></div></section>


<section style="background:var(--bg2)"><div class="wrap"><div class="head rv"><div><h2>Les incontournables</h2><p>Les produits que nos clients commandent le plus.</p></div><a class="btn ghost" href="#/menu">Tout le menu ${ic("arrow-right")}</a></div>
<div class="grid">${P.filter((p) => p.pop)
    .slice(0, 4)
    .map(card)
    .join("")}</div></div></section>

<section><div class="wrap"><div class="head rv"><div><h2>Offres & menus combinés</h2><p>Burger + frites + boisson : le trio gagnant, à prix réduit.</p></div></div>
<div class="grid">${P.filter((p) => p.cat === "menus")
    .map(card)
    .join("")}</div></div></section>

<section class="story-section"><div class="wrap story-split"><div class="story-copy rv"><span class="eyebrow">Notre histoire</span><h2>La passion du goût, au cœur de chaque assiette.</h2>
<p>Chez ${CONFIG.name}, chaque recette commence par une envie simple : faire plaisir. Notre cuisine met à l'honneur des produits soigneusement choisis, des associations généreuses et le savoir-faire de notre équipe.</p>
<p>Du premier geste en cuisine au moment où le plat arrive à votre table, nous cultivons le goût du détail et le plaisir de partager un bon repas.</p>
<a class="btn ghost" style="margin-top:1.5rem" href="#/a-propos">Découvrir notre histoire ${ic("arrow-right")}</a></div>
<div class="story-photo rv"><img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=85" alt="Chef cuisinier préparant un plat dans une cuisine professionnelle" loading="lazy"><span class="photo-note">Le savoir-faire de notre chef</span></div></div></section>

<section class="chefs-preview"><div class="wrap"><div class="head rv"><div><span class="eyebrow">Notre équipe</span><h2>Les mains derrière vos plats préférés</h2><p>Une équipe passionnée qui met son expérience et sa créativité au service du goût.</p></div><a class="btn ghost" href="#/a-propos">Rencontrer nos chefs ${ic("arrow-right")}</a></div>
<div class="chef-grid"><article class="chef-card rv"><img src="images/chef2.jpg" alt="Chef en cuisine" loading="lazy"><div><h3>Le chef de cuisine</h3><p>Créativité, précision et passion du produit.</p></div></article><article class="chef-card rv"><img src="images/chef3.jpg" alt="Chef pâtissier au travail" loading="lazy"><div><h3>Notre équipe culinaire</h3><p>Le soin du détail à chaque préparation.</p></div></article></div></div></section>

<section><div class="wrap"><div class="band rv"><h2>On passe à table ?</h2><p>Découvrez notre carte ou réservez votre table en quelques instants.</p><a class="btn" href="#/menu">Commander maintenant ${ic("arrow-right")}</a></div></div></section>`;
}

let mCat = "all",
  mQ = "";
function menu(c) {
  mCat = c && (c === "all" || cat(c)) ? c : "all";
  mQ = "";
  return `<section><div class="wrap"><div class="head"><div><h2>Le menu</h2><p>Filtre par catégorie ou cherche un plat.</p></div></div>
 <div class="tools2"><div class="search"><label class="sr" for="q">Rechercher un plat</label><input id="q" type="search" placeholder="Rechercher un plat…" autocomplete="off"></div>
 <div class="chips" role="group" aria-label="Catégories">${[{ id: "all", label: "Tout" }, ...CATS].map((c) => `<button class="chip" data-cat="${c.id}" aria-pressed="${c.id === mCat}">${c.label}</button>`).join("")}</div></div>
 <p class="sr" id="res" aria-live="polite"></p><div id="list"></div></div></section>`;
}
function drawList() {
  const q = mQ.trim().toLowerCase();
  const r = P.filter(
    (p) =>
      (mCat === "all" || p.cat === mCat) &&
      (!q || (p.name + " " + p.desc).toLowerCase().includes(q)),
  );
  $("#list").innerHTML = r.length
    ? `<div class="grid">${r.map((p) => card({ ...p })).join("")}</div>`
    : `<div class="empty"><h3>Aucun résultat</h3><p>Essaie un autre mot ou une autre catégorie.</p><button class="btn ghost sm" style="margin-top:1rem" data-reset>Réinitialiser les filtres</button></div>`;
  $("#res").textContent = r.length + " produit(s) affiché(s)";
  $$("#list .rv").forEach((e) => e.classList.add("in"));
  $$(".chip").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.cat === mCat),
  );
  refreshIcons();
}

let pq = 1;
function product(id) {
  const p = prod(id);
  if (!p) return notFound();
  pq = 1;
  const ex = exCats.includes(p.cat);
  return `<section><div class="wrap"><a class="crumb" href="#/menu">${ic("arrow-left")}Retour au menu</a>
 <div class="prod"><div class="pic" style="--t:${p.t}">${p.pop ? '<span class="tag">Populaire</span>' : ""}${pArt(p)}</div>
 <div><span class="eyebrow">${cat(p.cat).label}</span><h1 style="font-size:clamp(2rem,6vw,3.2rem)">${esc(p.name)}</h1>
 <p style="color:var(--mut);margin:1rem 0">${esc(p.desc)}</p><p class="price" style="font-size:1.6rem">${fmt(p.price)}</p>
 ${ex ? `<fieldset style="border:0;padding:0;margin:1.5rem 0 0"><legend style="font-weight:700">Options & suppléments</legend>${EX.map((e) => `<label class="opt"><span><input type="checkbox" value="${e.id}" name="ex">${e.name}</span><b>${e.price ? "+" + fmt(e.price) : "Gratuit"}</b></label>`).join("")}</fieldset>` : ""}
 <div class="row" style="margin-top:1.75rem;flex-wrap:wrap"><div class="qty" role="group" aria-label="Quantité"><button data-q="-1" aria-label="Moins">−</button><output id="pq" aria-live="polite">1</output><button data-q="1" aria-label="Plus">+</button></div>
 <button class="btn" id="addp" data-pid="${p.id}" style="flex:1">Ajouter · <span id="pt">${fmt(p.price)}</span></button></div>
 <p id="okmsg" class="err" style="color:var(--ok)" role="status"></p></div></div></div></section>`;
}
function pTotal() {
  const p = prod($("#addp").dataset.pid);
  const ex = $$("input[name=ex]:checked")
    .map((i) => EX.find((e) => e.id === i.value).price)
    .reduce((a, b) => a + b, 0);
  $("#pt").textContent = fmt((p.price + ex) * pq);
}

function cartV() {
  if (!cart.length)
    return `<section><div class="wrap"><div class="empty"><h3>Ton panier est vide</h3><p>Ajoute un burger, un tacos ou un menu pour commencer.</p><a class="btn" style="margin-top:1.25rem" href="#/menu">Voir le menu</a></div></div></section>`;
  return `<section><div class="wrap"><div class="head"><h2>Mon panier</h2></div><div class="cartwrap"><div>
 ${cart
   .map((l) => {
     const p = prod(l.id);
     return `<div class="line"><div class="pic" style="--t:${p.t}">${pArt(p)}</div><div><strong>${esc(p.name)}</strong><small>${esc(exLabel(l))}</small><small>${fmt(unit(l))} / unité</small></div>
 <div class="r"><div class="qty" role="group" aria-label="Quantité ${esc(p.name)}"><button data-cq="${l.key}" data-d="-1" aria-label="Moins">−</button><output>${l.qty}</output><button data-cq="${l.key}" data-d="1" aria-label="Plus">+</button></div><span class="price">${fmt(lineTot(l))}</span><button class="rm" data-del="${l.key}">Supprimer</button></div></div>`;
   })
   .join("")}
 <button class="rm" data-clear>Vider le panier</button></div>
 <aside class="sum"><h3>Récapitulatif</h3><div class="row"><span>Articles</span><span>${nbItems()}</span></div><div class="row"><span>Sous-total</span><span>${fmt(total())}</span></div>
 <div class="row"><span>Livraison</span><span style="color:var(--mut)">selon zone</span></div><div class="row tot"><span>Total estimé</span><span class="price">${fmt(total())}</span></div>
 <a class="btn" style="width:100%;margin-top:1.25rem" href="#/commande">Poursuivre la commande ${ic("arrow-right")}</a></aside></div></div></section>`;
}

function checkout() {
  if (!cart.length) return cartV();
  return `<section><div class="wrap"><a class="crumb" href="#/panier">${ic("arrow-left")}Retour au panier</a><div class="head"><h2>Finaliser la commande</h2></div>
 <div class="cartwrap"><form id="of" novalidate>
  <fieldset class="f" style="border:0;padding:0"><legend style="font-weight:600;margin-bottom:.4rem">Mode de réception</legend><div class="seg">
   <label class="opt"><span><input type="radio" name="mode" value="Retrait sur place" checked>Retrait</span></label>
   <label class="opt"><span><input type="radio" name="mode" value="Livraison">Livraison</span></label></div></fieldset>
  <div class="f"><label for="nom">Nom complet *</label><input id="nom" name="nom" autocomplete="name" required><div class="err" id="e-nom"></div></div>
  <div class="f"><label for="tel">Téléphone *</label><input id="tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+229 01 00 00 00 00" required><div class="err" id="e-tel"></div></div>
  <div class="f" id="adrb" hidden><label for="adr">Adresse de livraison *</label><input id="adr" name="adr" autocomplete="street-address"><div class="err" id="e-adr"></div></div>
  <div class="f"><label for="note">Instructions complémentaires</label><textarea id="note" name="note" rows="3" maxlength="300" placeholder="Sans oignon, sonnette en panne…"></textarea></div>
  <div class="note">Ta commande sera envoyée par WhatsApp au restaurant. Aucun paiement n'est effectué sur ce site et aucune donnée n'est enregistrée sur un serveur.</div>
  <button class="btn" style="width:100%" type="submit">Envoyer ma commande sur WhatsApp</button></form>
 <aside class="sum"><h3>Ta commande</h3>${cart.map((l) => `<div class="row"><span>${l.qty} × ${esc(prod(l.id).name)}</span><span>${fmt(lineTot(l))}</span></div>`).join("")}<div class="row tot"><span>Total estimé</span><span class="price">${fmt(total())}</span></div></aside></div></div></section>`;
}

function done() {
  return `<section><div class="wrap"><div class="done"><div class="ok">${ic("check").replace('class="ic"', 'class="ic" style="width:40px;height:40px"')}</div>
 <h2>Merci${history.state && history.state.n ? ", " + esc(history.state.n) : ""} !</h2>
 <p style="color:var(--mut);margin:1rem 0 1.75rem">WhatsApp s'est ouvert avec ta commande. <strong style="color:var(--tx)">Envoie le message</strong> pour qu'elle nous parvienne : elle n'est pas enregistrée tant que tu ne l'as pas envoyée. Si rien ne s'est ouvert, vérifie que le bloqueur de fenêtres est désactivé.</p>
 <a class="btn" href="#/menu">Retour au menu</a></div></div></section>`;
}

const page = (t, b) =>
  `<section><div class="wrap doc"><h2>${t}</h2>${b}</div></section>`;
const notFound = () =>
  page(
    "Page introuvable",
    '<p>Cette page n\'existe pas.</p><a class="btn" href="#/">Retour à l\'accueil</a>',
  );
const pages = {
  "a-propos": () =>
    `<section class="about-page"><div class="wrap"><div class="about-intro rv"><span class="eyebrow">À propos de Mon Resto</span><h1>Le goût des bonnes choses.</h1><p>Une cuisine sincère, des recettes généreuses et une équipe qui aime vous recevoir.</p></div>
    <div class="about-feature"><div class="about-text rv"><span class="eyebrow">Notre philosophie</span><h2>Bien cuisiner. Bien accueillir. Faire plaisir.</h2><p>Mon Resto est né de la passion pour la cuisine et du désir de créer un lieu où chacun peut savourer un moment gourmand. Nous associons des ingrédients choisis, des gestes maîtrisés et une touche de créativité pour proposer une expérience simple et mémorable.</p><p>Notre priorité : la qualité dans l'assiette, la convivialité dans l'accueil et le plaisir de vous retrouver.</p></div><img class="about-main-image rv" src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1100&q=85" alt="Cuisine de restaurant chaleureuse" loading="lazy"></div>
    <div class="chef-heading rv"><span class="eyebrow">Les talents de la maison</span><h2>Rencontrez nos chefs</h2><p>Des passionnés qui font vivre notre cuisine chaque jour.</p></div>
    <div class="chef-grid about-chefs"><article class="chef-card rv"><img src="images/chef1.jpg" alt="Chef cuisinier dans sa cuisine" loading="lazy"><div><h3>Chef de cuisine</h3><p>Elle imagine et compose des plats généreux, avec une attention particulière portée aux saveurs et à la fraîcheur.</p></div></article><article class="chef-card rv"><img src="images/about-img.png" alt="Membre de l'équipe culinaire" loading="lazy"><div><h3>Chef de brigade</h3><p>Il veille à la régularité des préparations et au soin apporté à chaque assiette.</p></div></article><article class="chef-card rv"><img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=85" alt="Chef préparant une recette" loading="lazy"><div><h3>Création & saveurs</h3><p>Elle apporte de nouvelles idées et sublime les produits avec finesse.</p></div></article></div>
    </div></section>`,
  reservation: () => `
    <section class="reservation-page"><div class="wrap"><div class="reservation-intro"><span class="eyebrow">Votre moment gourmand</span><h1>Réservez votre table</h1><p>Préparez votre visite : indiquez vos coordonnées et le moment souhaité. Nous confirmerons votre réservation par WhatsApp.</p></div>
    <div class="reservation-layout"><div class="reservation-image"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85" alt="Salle de restaurant accueillante" loading="lazy"><div><strong>Un moment à partager</strong><span>Nous avons hâte de vous accueillir.</span></div></div>
    <form id="rf" class="reservation-form" novalidate><h2>Votre réservation</h2>
    <div class="f"><label for="rnom">Nom complet *</label><input id="rnom" name="nom" autocomplete="name" required placeholder="Votre nom"><div class="err" id="re-nom"></div></div>
    <div class="f"><label for="rtel">Téléphone *</label><input id="rtel" name="tel" type="tel" autocomplete="tel" required placeholder="+229 ..."><div class="err" id="re-tel"></div></div>
    <div class="reservation-fields"><div class="f"><label for="rdate">Date *</label><input id="rdate" name="date" type="date" required><div class="err" id="re-date"></div></div><div class="f"><label for="rtime">Heure *</label><input id="rtime" name="heure" type="time" required><div class="err" id="re-heure"></div></div></div>
    <div class="f"><label for="rpeople">Nombre de personnes *</label><select id="rpeople" name="personnes" required><option value="1">1 personne</option><option value="2" selected>2 personnes</option><option value="3">3 personnes</option><option value="4">4 personnes</option><option value="5">5 personnes</option><option value="6">6 personnes</option><option value="7">7 personnes</option><option value="8">8 personnes</option><option value="9">9 personnes</option><option value="10">10 personnes</option></select></div>
    <div class="f"><label for="rnote">Demande particulière</label><textarea id="rnote" name="note" rows="3" placeholder="Une précision pour notre équipe (facultatif)"></textarea></div>
    <p class="note">Votre demande sera transmise par WhatsApp. La réservation sera confirmée par notre équipe en retour.</p><button class="btn" type="submit">${ic("calendar-check")} Envoyer ma demande</button></form></div></div></section>`,
  contact: () =>
    page(
      "Contact & localisation",
      `<p>${ic("map-pin")} ${esc(CONFIG.address)}</p><p>Téléphone : <a href="tel:${CONFIG.phone.replace(/\s/g, "")}">${CONFIG.phone}</a><br>E-mail : <a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p><h3>Horaires</h3>${CONFIG.hours.map((h) => `<p><strong style="color:var(--tx)">${h[0]}</strong> : ${h[1]}</p>`).join("")}<p><a class="btn" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">Écrire sur WhatsApp</a></p>`,
    ),
  faq: () =>
    page(
      "Questions fréquentes",
      [
        [
          "Comment commander ?",
          "Ajoute des produits au panier, remplis le formulaire de commande puis envoie le message WhatsApp généré.",
        ],
        [
          "Puis-je payer en ligne ?",
          "Non. Le paiement se fait à la réception ou selon les modalités convenues avec le restaurant.",
        ],
        [
          "Puis-je modifier un produit ?",
          "Oui, des suppléments sont proposés sur la fiche produit. Tu peux aussi ajouter une instruction dans le formulaire.",
        ],
        [
          "Ma commande est-elle enregistrée ?",
          "Elle est transmise au restaurant dès que tu envoies le message WhatsApp.",
        ],
      ]
        .map(
          (q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`,
        )
        .join(""),
    ),
  livraison: () =>
    page(
      "Informations de livraison",
      `<p>Deux modes de réception : retrait sur place ou livraison.</p><h3>Zones et frais</h3><p>Les frais et délais dépendent de ton adresse. Ils te sont confirmés par le restaurant sur WhatsApp avant la préparation.</p><h3>Retrait</h3><p>Présente-toi au restaurant avec ton nom : ta commande sera prête.</p>`,
    ),
  mentions: () =>
    page(
      "Mentions & confidentialité",
      `<p>Éditeur : ${CONFIG.name} – ${esc(CONFIG.address)}. <em>À compléter avec les informations légales de l'entreprise.</em></p><h3>Données personnelles</h3><p>Le nom, le téléphone et l'adresse saisis servent uniquement à générer ton message de commande. Ils ne sont pas stockés sur un serveur par ce site. Le panier est conservé dans ton navigateur.</p>`,
    ),
};

/* ============ ROUTEUR ============ */
function route() {
  const [, r = "", arg] = location.hash.replace("#", "").split("/");
  const app = $("#app");
  let h;
  if (r === "") h = home();
  else if (r === "menu") h = menu(arg);
  else if (r === "produit") h = product(arg);
  else if (r === "panier") h = cartV();
  else if (r === "commande") h = checkout();
  else if (r === "merci") h = done();
  else if (pages[r]) h = pages[r]();
  else h = notFound();
  app.innerHTML = h;
  document.title =
    (r ? r.charAt(0).toUpperCase() + r.slice(1) + " – " : "") + CONFIG.name;
  $$("nav a").forEach((a) => a.removeAttribute("aria-current"));
  const cur = $(`nav a[href="#/${r}"]`);
  if (cur) cur.setAttribute("aria-current", "page");
  $("#nav").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
  if (r === "menu") drawList();
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
  reveal();
}
let io;
function reveal() {
  if (!("IntersectionObserver" in window)) {
    $$(".rv").forEach((e) => e.classList.add("in"));
    return;
  }
  io && io.disconnect();
  io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  $$(".rv:not(.in)").forEach((e) => io.observe(e));
}

/* ============ ÉVÉNEMENTS ============ */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.quick) add(t.dataset.quick);
  else if (t.dataset.cat) {
    mCat = t.dataset.cat;
    drawList();
  } else if ("reset" in t.dataset) {
    mCat = "all";
    mQ = "";
    $("#q").value = "";
    drawList();
  } else if (t.dataset.q) {
    pq = Math.max(1, Math.min(20, pq + +t.dataset.q));
    $("#pq").textContent = pq;
    pTotal();
  } else if (t.id === "addp") {
    add(
      t.dataset.pid,
      pq,
      $$("input[name=ex]:checked").map((i) => i.value),
    );
    $("#okmsg").textContent = "✓ Ajouté au panier.";
  } else if (t.dataset.cq) {
    const l = cart.find((x) => x.key === t.dataset.cq);
    l.qty += +t.dataset.d;
    if (l.qty < 1) cart = cart.filter((x) => x !== l);
    if (l.qty > 50) l.qty = 50;
    save();
    updBadge();
    $("#app").innerHTML = cartV();
  } else if (t.dataset.del) {
    cart = cart.filter((x) => x.key !== t.dataset.del);
    save();
    updBadge();
    $("#app").innerHTML = cartV();
    toast("Article supprimé");
  } else if ("clear" in t.dataset) {
    cart = [];
    save();
    updBadge();
    $("#app").innerHTML = cartV();
  } else if (t.id === "burger") {
    const o = $("#nav").classList.toggle("open");
    t.setAttribute("aria-expanded", o);
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") {
    mQ = e.target.value;
    drawList();
  }
  if (e.target.name === "ex") pTotal();
  if (e.target.name === "mode") {
    const d = e.target.value === "Livraison";
    $("#adrb").hidden = !d;
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("#nav").classList.remove("open");
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "rf") {
    e.preventDefault();
    const f = e.target,
      v = (n) => f.elements[n].value.trim();
    const errors = {
      nom: v("nom").length < 2 ? "Indique ton nom complet." : "",
      tel: !/^[+]?[-\d\s().]{8,18}$/.test(v("tel"))
        ? "Numéro de téléphone invalide."
        : "",
      date: !v("date") ? "Choisis une date." : "",
      heure: !v("heure") ? "Choisis une heure." : "",
    };
    let first = null;
    Object.entries(errors).forEach(([n, m]) => {
      const el = f.elements[n];
      $("#re-" + n).textContent = m;
      if (m) {
        el.setAttribute("aria-invalid", "true");
        first = first || el;
      } else el.removeAttribute("aria-invalid");
    });
    if (first) {
      first.focus();
      toast("Vérifie les champs signalés.");
      return;
    }
    const msg = `Bonjour ${CONFIG.name}, je souhaite demander une réservation :\n\nNom : ${v("nom")}\nTéléphone : ${v("tel")}\nDate : ${v("date")}\nHeure : ${v("heure")}\nNombre de personnes : ${v("personnes")}\n${v("note") ? "Demande : " + v("note") + "\n" : ""}\nMerci de me confirmer la disponibilité.`;
    window.open(
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener",
    );
    toast("Votre demande de réservation est prête sur WhatsApp.");
    return;
  }
  if (e.target.id !== "of") return;
  e.preventDefault();
  const f = e.target,
    v = (n) => f.elements[n].value.trim(),
    liv = f.elements.mode.value === "Livraison";
  const errs = {
    nom: v("nom").length < 2 ? "Indique ton nom (2 caractères minimum)." : "",
    tel: !/^\+?[\d\s().-]{8,16}$/.test(v("tel"))
      ? "Numéro de téléphone invalide."
      : "",
    adr: liv && v("adr").length < 5 ? "Indique ton adresse de livraison." : "",
  };
  let first = null;
  ["nom", "tel", "adr"].forEach((n) => {
    const m = errs[n],
      i = f.elements[n];
    $("#e-" + n).textContent = m;
    m
      ? (i.setAttribute("aria-invalid", "true"),
        i.setAttribute("aria-describedby", "e-" + n),
        (first = first || i))
      : i.removeAttribute("aria-invalid");
  });
  if (first) {
    first.focus();
    toast("Corrige les champs signalés.");
    return;
  }
  let m = `Bonjour ${CONFIG.name}, je souhaite commander :\n\n`;
  cart.forEach((l) => {
    m += `• ${l.qty} × ${prod(l.id).name}${l.ex.length ? " (" + exLabel(l) + ")" : ""} – ${fmt(lineTot(l))}\n`;
  });
  m += `\nTotal estimé : ${fmt(total())}\nMode : ${f.elements.mode.value}\n`;
  if (liv) m += `Adresse : ${v("adr")}\n`;
  m += `Nom : ${v("nom")}\nTéléphone : ${v("tel")}\n`;
  if (v("note")) m += `Instructions : ${v("note")}\n`;
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`;
  const w = window.open(url, "_blank", "noopener");
  history.replaceState({ n: v("nom").split(" ")[0] }, "");
  cart = [];
  save();
  updBadge();
  location.hash = "#/merci";
  if (!w) toast("Autorise les fenêtres pour ouvrir WhatsApp.");
});
window.addEventListener("hashchange", route);

/* ============ INIT ============ */
$("#logo").innerHTML = CONFIG.name.replace(/(\S+)$/, "<b>$1</b>");
const soc = Object.entries(CONFIG.social)
  .filter(([, u]) => u)
  .map(
    ([n, u]) =>
      `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n[0].toUpperCase() + n.slice(1)}</a></li>`,
  )
  .join("");
$("#foot").innerHTML =
  `<div class="fg"><div><a class="logo" href="#/">${$("#logo").innerHTML}</a><p style="margin-top:.75rem">${CONFIG.tagline}</p></div>
<div><h3>Horaires</h3><ul>${CONFIG.hours.map((h) => `<li>${h[0]}<br>${h[1]}</li>`).join("")}</ul></div>
<div><h3>Contact</h3><ul><li>${esc(CONFIG.address)}</li><li><a href="tel:${CONFIG.phone.replace(/\s/g, "")}">${CONFIG.phone}</a></li><li><a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>${soc}</ul></div>
<div><h3>Infos</h3><ul><li><a href="#/livraison">Livraison</a></li><li><a href="#/faq">FAQ</a></li><li><a href="#/mentions">Mentions & confidentialité</a></li></ul></div></div>
<p class="copy">&copy; Fadel TAÏROU, ${new Date().getFullYear()} ${CONFIG.name}. </p>`;
updBadge();
route();
