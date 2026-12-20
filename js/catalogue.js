/* Launch catalogue helpers. Draft SKUs stay unsellable until the activation gate passes. */
(function (root) {
  const COMING_SOON = 'Coming Soon — Launching After Quality & Sample Verification';
  const data = root.FUDJ_CATALOGUE || { products: [], components: [] };
  const CAT_CODE = {
    'Local Flowers': 'flowers',
    'Chocolate Gifts': 'chocgifts',
    'New Baby': 'newbaby',
    'Everyday & Occasion Baskets': 'baskets',
    'Signature FUDJ Gifts': 'signature'
  };
  const BABY_FILTER = { NB001: 'girl', NB002: 'boy', NB003: 'neutral', NB004: 'twins' };
  const stagingPreview = () => {
    try { return new URLSearchParams(location.search).get('staging') === '1'; }
    catch (e) { return false; }
  };
  const bySku = sku => data.products.find(p => p.sku === sku);
  const isLaunchSku = id => !!bySku(id);
  const canPurchase = p => {
    if (!p) return false;
    if (!p.launch) return true;
    return p.status === 'ACTIVE' && Number(p.quantity_available) > 0 && !!p.production_image;
  };
  const eligibleQuantity = (sku, inventory) => {
    const product = bySku(sku);
    if (!product) return 0;
    const stock = inventory || Object.fromEntries((data.components || []).map(c => [c.component_sku, Number(c.verified_on_hand_quantity) || 0]));
    const fromBom = product.bom.reduce((min, line) => {
      const have = Number(stock[line.component_sku]) || 0;
      return Math.min(min, Math.floor(have / line.quantity));
    }, Number(product.quantity_available) || 0);
    return Math.max(0, fromBom);
  };
  const storefrontProduct = (p, i) => ({
    id: p.sku,
    sku: p.sku,
    launch: 1,
    collection: p.collection || 1,
    c: CAT_CODE[p.category] || 'gifts',
    n: p.name,
    d: p.description,
    img: p.production_image || '',
    sz: [['Launch configuration', p.proposed_test_price_pkr]],
    pop: 80 + i,
    tag: 'Coming soon',
    status: p.status,
    quantity_available: p.quantity_available,
    concept_image: p.concept_image,
    production_image: p.production_image,
    proposed_test_price_pkr: p.proposed_test_price_pkr,
    verified_actual_cost_pkr: p.verified_actual_cost_pkr,
    max_direct_cost_pkr_at_40pct: p.max_direct_cost_pkr_at_40pct,
    sourcing_type: p.sourcing_type,
    availability_rule: p.availability_rule,
    price_status: p.price_status,
    occasion: p.occasion,
    customer_fields: p.customer_fields,
    handling: p.handling,
    baby_filter: BABY_FILTER[p.sku] || '',
    bom: p.bom,
    category_name: p.category
  });
  const bomLines = p => (p.bom || []).map(line => {
    const c = line.component || {};
    const t3 = /_T3$/.test(line.component_sku) ? ' · one sealed retail pack of 3 pieces' : '';
    const sealed = /sealed/.test(line.unit) ? ' · factory-sealed' : '';
    const size = c.size_weight ? ' · ' + c.size_weight : '';
    return `${line.quantity} × ${c.name || line.component_sku} (${line.unit}${t3}${sealed}${size})`;
  });
  const contentsLine = p => bomLines(p).join('; ');
  const allergenNotes = p => [...new Set((p.bom || []).map(line => line.component && line.component.manufacturer_allergen_note).filter(Boolean))];
  const mediaHtml = (p, esc) => {
    if (canPurchase(p) && p.production_image) {
      return `<img src="${esc(p.production_image)}" alt="${esc(p.n)}" loading="lazy">`;
    }
    if (stagingPreview() && p.concept_image) {
      return `<div class="concept-media"><img src="${esc(p.concept_image)}" alt="Concept reference for ${esc(p.n)}, not a real product photograph" loading="lazy"><span class="concept-flag">Concept image — not a real product photograph</span></div>`;
    }
    return `<div class="coming-soon-media"><b>${esc(COMING_SOON)}</b><small>${esc(p.sku)} · ${esc(p.category_name || '')}</small></div>`;
  };
  root.FUDJ_CATALOGUE_UI = {
    COMING_SOON, data, stagingPreview, bySku, isLaunchSku, canPurchase, eligibleQuantity,
    storefrontProduct, bomLines, contentsLine, allergenNotes, mediaHtml, CAT_CODE, BABY_FILTER
  };
})(window);
