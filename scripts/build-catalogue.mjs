#!/usr/bin/env node
/* Generate structured catalogue JSON/JS from the exact launch-pack CSVs.
   Collection 01 (FL/GF) stays in catalogue/*.csv.
   Collection 02 (NB/BH/SG) stays in catalogue/collection-02/*.csv.
   Shared component SKUs are upserted by ID without overwriting verified cost/stock. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catDir = path.join(root, 'catalogue');
const c2Dir = path.join(catDir, 'collection-02');

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  const header = rows.shift();
  return rows.filter(r => r.some(v => v !== '')).map(r => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));
}

const emptyToNull = v => (v === '' || v == null ? null : v);
const numOrNull = v => (v === '' || v == null ? null : Number(v));

const ALLERGENS = {
  KITKAT_415: 'Manufacturer pack label: milk, gluten (wheat), soy. May contain nuts. Confirm against the sealed pack before activation.',
  SNICKERS_50: 'Manufacturer pack label: peanuts, milk, soy, egg. May contain tree nuts. Confirm against the sealed pack before activation.',
  DAIRYMILK_40: 'Manufacturer pack label: milk, soy. May contain nuts and gluten. Confirm against the sealed pack before activation.',
  BUENO_43: 'Manufacturer pack label: milk, hazelnuts, soy, gluten (wheat). Confirm against the sealed pack before activation.',
  RAFFAELLO_T3: 'Manufacturer pack label: milk, almonds, soy. May contain other nuts. One T3 pack is one sealed retail pack of 3 pieces.',
  ROCHER_T3: 'Manufacturer pack label: milk, hazelnuts, soy, gluten (wheat). May contain other nuts. One T3 pack is one sealed retail pack of 3 pieces.',
  POPCORN45: 'Confirm the manufacturer pack label on the sealed 45 g popcorn pack before activation.',
  JUICE_200: 'Confirm the manufacturer pack label on the sealed 200 ml juice carton before activation.',
  TEA85: 'Confirm the manufacturer pack label and exact weight on the sealed tea pack before activation.',
  RUSK: 'Confirm brand, size, and manufacturer allergen label on the sealed rusk pack before activation.'
};

const SIZE_WEIGHT = {
  LAYETTE_PINK: 'Newborn 0–3 month, 5-piece set',
  LAYETTE_BLUE: 'Newborn 0–3 month, 5-piece set',
  LAYETTE_IVORY: 'Newborn 0–3 month, 5-piece set',
  BROWNIE_BOX4: 'Sealed 4-piece box; kitchen weight pending confirmation',
  BROWNIE_BOX6: 'Sealed 6-piece box; kitchen weight pending confirmation',
  COOKIE_BOX2: 'Sealed 2-piece box; kitchen weight pending confirmation',
  COOKIE_BOX4: 'Sealed 4-piece box; kitchen weight pending confirmation',
  COOKIE_BOX6: 'Sealed 6-piece box; kitchen weight pending confirmation',
  COOKIE_SINGLE: 'Individually sealed cookie; kitchen weight pending confirmation',
  CROISSANT: 'Separately packed croissant; kitchen weight pending confirmation',
  MUFFIN: 'Separately packed muffin; kitchen weight pending confirmation',
  MINICAKE4: '4-inch mini cake in a secured window box; kitchen weight pending confirmation',
  CUPCAKE_BOX4: '4 cupcakes in a secured food-safe box; kitchen weight pending confirmation',
  POPCORN45: '45 g sealed pack',
  MUG_WHITE: 'Plain white porcelain mug LYMG30PL1WH',
  JUICE_200: '200 ml carton',
  TEA85: '85 g sealed pack; exact listed weight still to confirm',
  RUSK: 'Target 200 g sealed packet; brand and size still to confirm',
  KITKAT_415: '41.5 g sealed bar',
  SNICKERS_50: '50 g sealed bar',
  ROSE_PINK: '1 stem',
  CHRYS_WHITE: '1 stem'
};

function componentRecord(c, existing) {
  const next = {
    component_sku: c.component_sku,
    name: c.name,
    unit: c.unit,
    retail_benchmark_pkr: numOrNull(c.retail_benchmark_pkr),
    verified_landed_cost_pkr: numOrNull(c.verified_landed_cost_pkr),
    verified_on_hand_quantity: numOrNull(c.verified_on_hand_quantity),
    source_status: c.source_status,
    source_url: emptyToNull(c.source_url),
    manufacturer_allergen_note: ALLERGENS[c.component_sku] || null,
    t3_pack_note: /_T3$/.test(c.component_sku) ? 'One T3 unit is one factory-sealed retail pack of 3 pieces, never three packs.' : null,
    size_weight: SIZE_WEIGHT[c.component_sku] || null
  };
  if (!existing) return next;
  return {
    ...existing,
    name: existing.name || next.name,
    unit: existing.unit || next.unit,
    retail_benchmark_pkr: existing.retail_benchmark_pkr ?? next.retail_benchmark_pkr,
    verified_landed_cost_pkr: existing.verified_landed_cost_pkr ?? next.verified_landed_cost_pkr,
    verified_on_hand_quantity: existing.verified_on_hand_quantity ?? next.verified_on_hand_quantity,
    source_status: existing.source_status || next.source_status,
    source_url: existing.source_url || next.source_url,
    manufacturer_allergen_note: existing.manufacturer_allergen_note || next.manufacturer_allergen_note,
    t3_pack_note: existing.t3_pack_note || next.t3_pack_note,
    size_weight: existing.size_weight || next.size_weight
  };
}

function mapProduct(p, bom, componentBySku, collection, opsBySku) {
  const file = path.basename(p.concept_image);
  const lines = bom.filter(b => b.product_sku === p.sku).map(b => ({
    product_sku: b.product_sku,
    component_sku: b.component_sku,
    quantity: Number(b.quantity),
    unit: b.unit,
    requirement: b.requirement,
    component: componentBySku[b.component_sku] || null
  }));
  const ops = opsBySku[p.sku] || null;
  return {
    sku: p.sku,
    name: p.name,
    category: p.category,
    collection,
    description: p.description,
    sourcing_type: p.sourcing_type,
    status: p.status,
    quantity_available: Number(p.quantity_available),
    pack_concept_image: p.concept_image,
    concept_image: 'assets/concept/' + file,
    production_image: emptyToNull(p.production_image),
    proposed_test_price_pkr: Number(p.proposed_test_price_pkr),
    verified_actual_cost_pkr: numOrNull(p.verified_actual_cost_pkr),
    max_direct_cost_pkr_at_40pct: Number(p.max_direct_cost_pkr_at_40pct),
    chocolate_retail_benchmark_pkr: numOrNull(p.chocolate_retail_benchmark_pkr),
    model_other_cost_pkr: numOrNull(p.model_other_cost_pkr),
    model_total_cost_pkr: numOrNull(p.model_total_cost_pkr),
    model_contribution_pct: numOrNull(p.model_contribution_pct),
    availability_rule: p.availability_rule,
    price_status: ops?.price_status || 'PROPOSED ONLY',
    occasion: ops?.occasion || null,
    customer_fields: ops?.customer_fields || null,
    handling: ops?.handling || null,
    known_external_retail_reference_pkr: ops ? numOrNull(ops.known_external_retail_reference_pkr) : null,
    remaining_direct_cost_budget_pkr: ops ? numOrNull(ops.remaining_direct_cost_budget_pkr) : null,
    bom: lines
  };
}

const products1 = parseCsv(fs.readFileSync(path.join(catDir, 'products.csv'), 'utf8'));
const components1 = parseCsv(fs.readFileSync(path.join(catDir, 'component_master.csv'), 'utf8'));
const bom1 = parseCsv(fs.readFileSync(path.join(catDir, 'bill_of_materials.csv'), 'utf8'));
const products2 = parseCsv(fs.readFileSync(path.join(c2Dir, 'products.csv'), 'utf8'));
const components2 = parseCsv(fs.readFileSync(path.join(c2Dir, 'component_master.csv'), 'utf8'));
const bom2 = parseCsv(fs.readFileSync(path.join(c2Dir, 'bill_of_materials.csv'), 'utf8'));
const ops2 = parseCsv(fs.readFileSync(path.join(c2Dir, 'operations_and_pricing.csv'), 'utf8'));

const componentBySku = {};
for (const c of components1) componentBySku[c.component_sku] = componentRecord(c);
for (const c of components2) componentBySku[c.component_sku] = componentRecord(c, componentBySku[c.component_sku]);

const opsBySku = Object.fromEntries(ops2.map(o => [o.sku, o]));
const bom = [...bom1, ...bom2];

const catalogue = {
  pack: 'FUDJ Launch Catalogue Implementation Pack + Collection 02',
  pack_date: '2026-12-20',
  activation_rule: 'status === "ACTIVE" && quantity_available > 0 && production_image',
  cost_ceiling_note: 'max_direct_cost_pkr_at_40pct is the 60% direct-cost ceiling that leaves 40% direct contribution. verified_actual_cost_pkr stays null until landed cost is confirmed. Do not assert margin from planning figures.',
  t3_note: 'A T3 pack is one retail pack of three chocolates, never three packs. All bars and T3 packs stay factory-sealed.',
  image_rule: 'concept_image files are AI-generated references. They are not production photographs and must not be shown as real product photos on the live storefront.',
  offer_rule: 'Proposed test prices and draft availability are not confirmed customer offers.',
  components: Object.values(componentBySku),
  products: [
    ...products1.map(p => mapProduct(p, bom1, componentBySku, 1, {})),
    ...products2.map(p => mapProduct(p, bom2, componentBySku, 2, opsBySku))
  ]
};

const expected = ['FL001','FL002','FL003','FL004','FL005','FL006','GF001','GF002','GF003','GF004','NB001','NB002','NB003','NB004','BH001','BH002','BH003','BH004','SG001','SG002','SG003','SG004'];
if (catalogue.products.map(p => p.sku).join(',') !== expected.join(',')) throw new Error('SKU list mismatch');
for (const p of catalogue.products) {
  if (p.status !== 'DRAFT') throw new Error(p.sku + ' must stay DRAFT');
  if (p.quantity_available !== 0) throw new Error(p.sku + ' quantity_available must be 0');
  if (p.verified_actual_cost_pkr !== null) throw new Error(p.sku + ' verified cost must be null');
  if (p.production_image !== null) throw new Error(p.sku + ' production_image must be null');
  const img = path.join(root, p.concept_image);
  if (!fs.existsSync(img)) throw new Error('Missing concept image ' + p.concept_image);
  if (!p.bom.length) throw new Error(p.sku + ' has no BOM rows');
}

fs.writeFileSync(path.join(catDir, 'catalogue.json'), JSON.stringify(catalogue, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'js/catalogue-data.js'), 'window.FUDJ_CATALOGUE=' + JSON.stringify(catalogue) + ';\n');
console.log('Wrote catalogue.json and js/catalogue-data.js for', catalogue.products.map(p => p.sku).join(', '));
