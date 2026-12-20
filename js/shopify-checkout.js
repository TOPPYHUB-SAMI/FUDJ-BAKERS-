/* FUDJ Bakers → Shopify cart permalink checkout */
(function (root) {
  const SHOPIFY_STORE = "486e-v5pfhj-u0.myshopify.com";
  const SHOPIFY_VARIANTS = {
    "fudge|1 lb|Classic fudge": ["69386222076139", 1950], "fudge|1 lb|Extra dark": ["69386222108907", 2100], "fudge|1 lb|Salted caramel fudge": ["69386222141675", 2150],
    "fudge|2 lb|Classic fudge": ["69386222174443", 3600], "fudge|2 lb|Extra dark": ["69386222207211", 3750], "fudge|2 lb|Salted caramel fudge": ["69386222239979", 3800],
    "fudge|3 lb|Classic fudge": ["69386222272747", 5200], "fudge|3 lb|Extra dark": ["69386222305515", 5350], "fudge|3 lb|Salted caramel fudge": ["69386222338283", 5400],
    "basque|Slice": ["69386222371051", 750], "basque|6 in": ["69386222403819", 3200], "basque|8 in": ["69386222436587", 4600],
    "cookies|Box of 4": ["69386222469355", 1200], "cookies|Box of 6": ["69386222502123", 1750], "cookies|Box of 12": ["69386222534891", 3300],
    "orange|1 lb": ["69386222567659", 2100], "orange|2 lb": ["69386222600427", 3800],
    "velvet|1 lb|Classic cream cheese": ["69386222633195", 1900], "velvet|1 lb|Chocolate cream cheese": ["69386222665963", 2050],
    "velvet|2 lb|Classic cream cheese": ["69386222698731", 3500], "velvet|2 lb|Chocolate cream cheese": ["69386222731499", 3650],
    "velvet|3 lb|Classic cream cheese": ["69386222764267", 5100], "velvet|3 lb|Chocolate cream cheese": ["69386222797035", 5250],
    "giftbox|Box": ["69386222829803", 3200], "giftbox|Large": ["69386222862571", 5200],
    "drip|1 lb": ["69386222895339", 1750], "drip|2 lb": ["69386222928107", 3200], "drip|3 lb": ["69386222960875", 4600],
    "strawcheese|Slice": ["69386222993643", 750], "strawcheese|6 in": ["69386223026411", 3100],
    "candles|2 lb": ["69386223321323", 4100], "candles|3 lb": ["69386223354091", 5700],
    "caramel|1 lb": ["69386223386859", 1900], "caramel|2 lb": ["69386223419627", 3500], "caramel|3 lb": ["69386223452395", 5000],
    "shortcake|1 lb": ["69386223485163", 1650], "shortcake|2 lb": ["69386223517931", 3000],
    "lotus|Box of 4": ["69386223550699", 1250], "lotus|Box of 6": ["69386223583467", 1800],
    "tres|Single": ["69386223616235", 590], "tres|Tray for 6": ["69386223649003", 2600],
    "brioche|Loaf": ["69386223681771", 480], "sando|Loaf": ["69386223747307", 420],
    "buns|6 pack": ["69386223812843", 520], "buns|12 pack": ["69386223845611", 980], "multi|Loaf": ["69386224042219", 450],
    "h-classic|Classic": ["69386224107755", 6500], "h-classic|Grand": ["69386224140523", 10500], "h-eid|Hamper": ["69386224173291", 8200],
    "b-latex|Bunch of 10": ["69386224271595", 1200], "b-latex|Bunch of 20": ["69386224304363", 2100],
    "b-bouquet|5 balloons": ["69386224337131", 1800], "b-bouquet|8 balloons": ["69386224369899", 2700],
    "b-num|One digit": ["69386224632043", 950], "b-num|Two digits": ["69386224664811", 1800],
    "b-foil|One": ["69386224861419", 550], "b-foil|Three": ["69386224894187", 1400],
    "card-confetti|Standard": ["69386224959723", 300], "card-confetti|Large with envelope": ["69386224992491", 550],
    "card-rose|Standard": ["69386225025259", 300], "card-rose|Large with envelope": ["69386225058027", 550],
    "card-gold|Standard": ["69386225123563", 300], "card-gold|Large with envelope": ["69386225156331", 550],
    "card-kids|Standard": ["69386225221867", 300], "card-kids|Large with envelope": ["69386225254635", 550],
    "card-eid|Standard": ["69386225287403", 300], "card-eid|Large with envelope": ["69386225320171", 550],
    "card-cloud|Standard": ["69386225352939", 300], "card-cloud|Large with envelope": ["69386225385707", 550],
    "card-wreath|Standard": ["69386225451243", 350], "card-wreath|Large with envelope": ["69386225484011", 600],
    "card-cake|Standard": ["69386225516779", 350], "card-cake|Large with envelope": ["69386225549547", 600],
    "card-mehndi|Standard": ["69386225713387", 350], "card-mehndi|Large with envelope": ["69386225746155", 600],
    "card-balloon|Standard": ["69386225811691", 350], "card-balloon|Large with envelope": ["69386225844459", 600],
    "card-lantern|Standard": ["69386225877227", 350], "card-lantern|Large with envelope": ["69386225909995", 600],
    "card-botanic|Standard": ["69386225942763", 350], "card-botanic|Large with envelope": ["69386225975531", 600],
    "card-stars|Standard": ["69386226204907", 350], "card-stars|Large with envelope": ["69386226237675", 600],
    "card-water|Standard": ["69386226270443", 350], "card-water|Large with envelope": ["69386226303211", 600],
    "card-terrazzo|Standard": ["69386226335979", 350], "card-terrazzo|Large with envelope": ["69386226368747", 600],
    "card-heart|Standard": ["69386226663659", 350], "card-heart|Large with envelope": ["69386226696427", 600],
    "ph-mug|11 oz": ["69386227089643", 1500], "ph-mug|15 oz": ["69386227122411", 1800],
    "ph-cushion|16 in": ["69386227187947", 2400],
    "ph-frame|6 x 8 in": ["69386227220715", 1900], "ph-frame|8 x 10 in": ["69386227253483", 2600],
    "ch-truffle|Box of 9": ["69386227482859", 1600], "ch-truffle|Box of 16": ["69386227515627", 2700],
    "ch-dates|Box of 12": ["69386227548395", 1900], "ch-dates|Box of 24": ["69386227581163", 3400],
    "ch-bark|Tin": ["69386227613931", 1350],
    "x-candles|Pack": ["69386227941611", 150], "x-num|One": ["69386228334827", 250],
    "x-flowers|Small": ["69386228596971", 1800], "x-flowers|Large": ["69386228629739", 3200], "x-knife|Set": ["69386228662507", 100],
    "decor|birthday": ["69386228695275", 5000], "decor|anni": ["69386228728043", 5000], "decor|trunk": ["69386228760811", 5000],
    "decor|arch": ["69386228793579", 5000], "decor|kids": ["69386228826347", 5000], "decor|nikah": ["69386228859115", 5000], "decor|corp": ["69386228891883", 5000],
    "customcake|1 lb": ["69386327032043", 2800], "customcake|2 lb": ["69386227908843", 4200], "customcake|3 lb": ["69386327064811", 5800],
    "customcake|addon|sculpted": ["69386327195883", 1500], "customcake|addon|photo": ["69386327228651", 200],
    "h-build|container|Gift box, small": ["69386224206059", 800], "h-build|container|Gift box, large": ["69386327130347", 1200],
    "h-build|container|Wicker basket": ["69386327097579", 800], "h-build|container|Hamper crate": ["69386327163115", 1500],
    "h-build|Basket": ["69386224206059", 800], "giftbox|wrap": ["69386327294187", 300], "giftbox|card": ["69386327621867", 300]
  };
  const DECOR_NAME_TO_ID = { "Birthday Room Surprise": "birthday", "Anniversary Romantic Room Setup": "anni", "Car Trunk Surprise": "trunk", "Balloon Arch & Photo Backdrop": "arch", "Kids Theme Party Decor": "kids", "Nikah / Bridal Shower / Mehndi Home Decor": "nikah", "Corporate / Office Celebration Setup": "corp" };
  const GIFTBOX_FILL_NAMES = ["Triple Chocolate Cookies", "Assorted Truffle Box", "Basque Cloud Cheesecake", "Chocolate Coated Dates", "Latex Balloon Bunch", "Fresh Flowers", "Floral Wreath Card", "Photo Mug"];
  const GIFTBOX_FILL_KEYS = ["cookies|Box of 6", "ch-truffle|Box of 9", "basque|Slice", "ch-dates|Box of 12", "b-latex|Bunch of 10", "x-flowers|Small", "card-wreath|Standard", "ph-mug|11 oz"];
  const BASKET_BUILD_LABELS = ["Chocolate fudge cake, 1 lb", "Basque cheesecake, 6 in", "Triple chocolate cookies, box of 6", "Assorted truffles, box of 9", "Chocolate coated dates, box of 12", "Latex balloons, bunch of 10", "Photo mug, photo sent on WhatsApp", "Fresh flowers, small bunch", "Greeting card with your note"];
  const BASKET_BUILD_KEYS = ["fudge|1 lb|Classic fudge", "basque|6 in", "cookies|Box of 6", "ch-truffle|Box of 9", "ch-dates|Box of 12", "b-latex|Bunch of 10", "ph-mug|11 oz", "x-flowers|Small", "giftbox|card"];
  const GIFTBOX_CONTAINERS = ["Gift box, small", "Gift box, large", "Wicker basket", "Hamper crate"];
  const FLAVOURED = { fudge: 1, velvet: 1 };

  const variantOf = key => {
    const row = SHOPIFY_VARIANTS[key];
    if (!row) throw new Error("No Shopify variant for " + key);
    return { key, id: String(row[0]), price: row[1] };
  };
  const addLine = (bag, key, qty) => {
    const v = variantOf(key);
    const hit = bag.find(x => x.id === v.id);
    if (hit) hit.qty += qty;
    else bag.push({ key: v.key, id: v.id, qty, price: v.price });
  };
  const sizeOnly = size => String(size || "").split(" · ")[0].trim();
  const isBuy = l => l && (l.id === "buy" || l.buy);
  const splitList = s => String(s || "").split(";").map(x => x.trim()).filter(Boolean);

  function mapCartLine(l) {
    const qty = Math.max(1, +l.qty || 1);
    const out = [];
    if (isBuy(l)) return out;
    if (/^(FL|GF|NB|BH|SG)\d{3}$/.test(l.id)) throw new Error("This launch catalogue item is still in draft and cannot go to Shopify checkout.");
    if (l.id === "decor" || l.decor) {
      const name = (l.decor && l.decor.type) || l.size;
      const setup = DECOR_NAME_TO_ID[name];
      if (!setup) throw new Error("Unknown decoration setup: " + name);
      addLine(out, "decor|" + setup, qty);
      return out;
    }
    if (l.id === "customcake") {
      const size = sizeOnly(l.size);
      addLine(out, "customcake|" + size, qty);
      if (String(l.opt || "").includes("Custom sculpted")) addLine(out, "customcake|addon|sculpted", qty);
      if (l.photo) addLine(out, "customcake|addon|photo", qty);
      return out;
    }
    if (l.id === "h-build") {
      if (GIFTBOX_CONTAINERS.includes(l.size)) {
        addLine(out, "h-build|container|" + l.size, qty);
        addLine(out, "giftbox|wrap", qty);
        const fills = splitList(String(l.opt || "").split(" · ")[0]);
        fills.forEach(name => {
          const i = GIFTBOX_FILL_NAMES.indexOf(name);
          if (i < 0) throw new Error("Unknown gift box fill: " + name);
          addLine(out, GIFTBOX_FILL_KEYS[i], qty);
        });
        return out;
      }
      addLine(out, "h-build|Basket", qty);
      splitList(l.opt).forEach(label => {
        const i = BASKET_BUILD_LABELS.indexOf(label);
        if (i < 0) throw new Error("Unknown basket item: " + label);
        addLine(out, BASKET_BUILD_KEYS[i], qty);
      });
      return out;
    }
    if (FLAVOURED[l.id]) {
      const size = sizeOnly(l.size);
      const flav = l.opt || String(l.size || "").split(" · ")[1] || (l.id === "fudge" ? "Classic fudge" : "Classic cream cheese");
      addLine(out, l.id + "|" + size + "|" + flav, qty);
      return out;
    }
    addLine(out, l.id + "|" + l.size, qty);
    return out;
  }

  function mapCart(cart, co) {
    const lines = [];
    (cart || []).forEach(l => mapCartLine(l).forEach(x => addLine(lines, x.key, x.qty)));
    if (co && co.gift && co.card && !(cart || []).some(l => l.design)) addLine(lines, co.card + "|Standard", 1);
    return lines;
  }

  const mappedTotal = lines => lines.reduce((s, l) => s + l.price * l.qty, 0);
  const cartPath = lines => lines.map(l => l.id + ":" + l.qty).join(",");

  function lineNote(l, nameOf) {
    if (isBuy(l)) {
      const b = l.buy || {};
      return "Buy it for me: " + (b.what || l.msg || "request") + (b.store ? " from " + b.store : "") + ". Item budget Rs " + (b.budget || 0) + ", service Rs " + (b.fee || 0) + (b.wrap ? ", gift wrap" : "") + ". Estimate Rs " + ((l.price || 0) * (l.qty || 1)) + ".";
    }
    if (l.decor) {
      const d = l.decor;
      return "Decoration: " + d.type + " in " + d.area + " on " + d.date + ", " + d.window + ". Setup fee Rs 5,000. Supplies billed at actual cost with receipts after approval. Theme: " + (d.palette || "") + (d.notes ? ". Notes: " + d.notes : "") + (d.supplies && d.supplies.length ? ". Supplies: " + d.supplies.join(", ") : "") + (l.photo ? ". Reference photo uploaded." : "");
    }
    const name = nameOf ? nameOf(l.id) : l.id;
    let t = (l.qty || 1) + " x " + name + ", " + l.size;
    if (l.opt && l.id !== "h-build") t += " (" + l.opt + ")";
    if (l.id === "h-build" && l.opt) t += " · " + l.opt;
    if (l.msg) t += ' · "' + l.msg + '"';
    if (l.photo) t += " · photo uploaded";
    if (l.design) t += ' · card front "' + (l.design.front || "") + '"' + (l.design.to ? " for " + l.design.to : "") + (l.design.from ? ", signed " + l.design.from : "") + (l.design.font ? ", " + l.design.font + " font" : "") + (l.design.photo ? ", with photo" : "");
    return t;
  }

  function cakeDetails(cart) {
    return (cart || []).filter(l => l.id === "customcake").map(l => {
      const bits = [l.size, l.opt, l.msg ? 'inscription "' + l.msg + '"' : "", l.photo ? "reference photo uploaded" : ""].filter(Boolean);
      return bits.join(" · ");
    }).join(" | ");
  }
  function decorDetails(cart) {
    return (cart || []).filter(l => l.decor).map(l => lineNote(l)).join(" | ");
  }
  function cardMessage(cart, co) {
    const F = (co && co.f) || {};
    if (F.note) return F.note;
    const designed = (cart || []).find(l => l.design && l.msg);
    if (designed) return designed.msg;
    const boxed = (cart || []).find(l => l.id === "h-build" && l.msg);
    return boxed ? boxed.msg : "";
  }

  function buildNote(state) {
    const cart = state.cart || [], co = state.co || {}, F = co.f || {}, area = state.area || "";
    const L = [];
    L.push("Mode: " + (co.gift ? "Gift" : "Self"));
    L.push("Lahore area: " + area);
    L.push("Delivery: " + (co.date || "") + (co.slot ? ", " + co.slot : ""));
    L.push("Address-free gifting: " + (co.gift && F.unknownAddr ? "Yes" : "No"));
    L.push("Sender: " + (F.name || "") + ", " + (F.phone || "") + (F.email ? ", " + F.email : ""));
    if (co.gift) {
      L.push("Recipient: " + (F.rname || "") + ", " + (F.rphone || ""));
      L.push("Recipient address: " + (F.unknownAddr ? "To be collected by FUDJ" : [F.addr, area, "Lahore"].filter(Boolean).join(", ")));
      if (F.surprise !== false) L.push("Keep it a surprise");
      if (F.anon) L.push("Anonymous gift");
      if (F.from && !F.anon) L.push("Signed from: " + F.from);
    } else {
      L.push("Address: " + [F.addr, area, "Lahore"].filter(Boolean).join(", "));
    }
    if (F.landmark && !(co.gift && F.unknownAddr)) L.push("Landmark: " + F.landmark);
    if (F.notes) L.push("Rider note: " + F.notes);
    const card = cardMessage(cart, co);
    if (card) L.push("Card message: " + card);
    if (co.gift && co.card && !cart.some(l => l.design)) L.push("Checkout card style: " + co.card);
    const cake = cakeDetails(cart);
    if (cake) L.push("Custom cake: " + cake);
    const decor = decorDetails(cart);
    if (decor) L.push(decor);
    L.push("Items:");
    cart.forEach(l => L.push("- " + lineNote(l, state.nameOf)));
    return L.join("\n");
  }

  function buildAttributes(state) {
    const cart = state.cart || [], co = state.co || {}, F = co.f || {};
    const attrs = {
      Mode: co.gift ? "Gift" : "Self",
      Area: state.area || "",
      DeliveryDate: co.date || "",
      DeliverySlot: co.slot || "",
      AddressFree: co.gift && F.unknownAddr ? "Yes" : "No",
      SenderName: F.name || "",
      SenderPhone: F.phone || "",
      RecipientName: co.gift ? (F.rname || "") : (F.name || ""),
      RecipientPhone: co.gift ? (F.rphone || "") : (F.phone || "")
    };
    const card = cardMessage(cart, co);
    if (card) attrs.CardMessage = card;
    const cake = cakeDetails(cart);
    if (cake) attrs.CakeDetails = cake;
    const decor = decorDetails(cart);
    if (decor) attrs.DecorDetails = decor;
    return attrs;
  }

  function checkoutParams(state) {
    const co = state.co || {}, F = co.f || {}, q = [];
    const add = (k, v) => { if (v != null && String(v) !== "") q.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(v))); };
    add("note", buildNote(state));
    const attrs = buildAttributes(state);
    Object.keys(attrs).forEach(k => add("attributes[" + k + "]", attrs[k]));
    if (F.email) add("checkout[email]", F.email);
    const addressFree = !!(co.gift && F.unknownAddr);
    if (!addressFree && F.addr) {
      const first = co.gift ? (F.rname || F.name) : F.name;
      const phone = co.gift ? (F.rphone || F.phone) : F.phone;
      add("checkout[shipping_address][first_name]", first);
      add("checkout[shipping_address][address1]", [F.addr, F.landmark].filter(Boolean).join(", "));
      add("checkout[shipping_address][city]", "Lahore");
      add("checkout[shipping_address][country]", "Pakistan");
      add("checkout[shipping_address][phone]", phone);
    }
    return q.join("&");
  }

  function pktTodayIso() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (e) {
      const d = new Date();
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    }
  }

  function buildShopifyCheckout(state) {
    const cart = state.cart || [];
    const buyOnly = cart.length > 0 && cart.every(isBuy);
    const lines = mapCart(cart, state.co);
    const total = mappedTotal(lines);
    const date = (state.co && state.co.date) || "";
    if (!date || date < pktTodayIso()) throw new Error("Please pick a delivery date of today or later in Pakistan.");
    if (buyOnly) return { buyOnly: true, lines, total: 0, url: "", note: buildNote(state), attributes: buildAttributes(state) };
    if (!lines.length) throw new Error("Cart has no Shopify items");
    const url = "https://" + SHOPIFY_STORE + "/cart/" + cartPath(lines) + "?" + checkoutParams(state);
    return { buyOnly: false, lines, total, url, note: buildNote(state), attributes: buildAttributes(state) };
  }

  const api = {
    SHOPIFY_STORE, SHOPIFY_VARIANTS, DECOR_NAME_TO_ID, GIFTBOX_FILL_NAMES, GIFTBOX_FILL_KEYS,
    BASKET_BUILD_LABELS, BASKET_BUILD_KEYS, GIFTBOX_CONTAINERS,
    mapCartLine, mapCart, mappedTotal, buildNote, buildAttributes, buildShopifyCheckout
  };
  root.FUDJ_SHOPIFY = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
