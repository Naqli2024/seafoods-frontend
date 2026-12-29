export const SPECIES = ["Vannamei", "Tiger Prawn", "Squid", "Cuttlefish"];
export const SKUS = [
  "Vannamei HLSO 26/30",
  "Tiger Prawn PD 16/20",
  "Squid Rings IQF",
];
const SP = SPECIES,
  SKU = SKUS;

export function parse(s) {
  const t = s.toLowerCase(),
    d = {},
    q = t.replace(/,/g, "").match(/(\d+\.?\d*)\s*kg/),
    mt = t.match(/(\d+\.?\d*)\s*mt/),
    sp = SP.find((x) => t.includes(x.toLowerCase().split(" ")[0]));
  if (/gate|vehicle|truck|lorry/.test(t)) {
    const v = s.match(/tn[\s-]?\d{2}[\s-]?[a-z]{1,2}[\s-]?\d{4}/i);
    if (v) d.vehicle = v[0].toUpperCase();
    if (/\bout\b|dispatch/.test(t)) d.dir = "OUT";
    else if (/\bin\b|inward|delivery/.test(t)) d.dir = "IN";
    return { n: "gate", d };
  }
  if (/\b(qc|test|salmonella|coliform|tpc|sensory)\b/.test(t)) {
    const l = s.match(/(pl|prd)[\s-]?\d+/i);
    if (l)
      d.lot = l[0]
        .toUpperCase()
        .replace(/\s/g, "")
        .replace(/^(PL|PRD)-?/, "$1-");
    const p = [
      ["salmonella", "Salmonella"],
      ["tpc", "TPC"],
      ["coliform", "Coliform"],
      ["sensory", "Sensory"],
    ].find((x) => t.includes(x[0]));
    if (p) d.param = p[1];
    if (/\bfail|detected|reject/.test(t)) d.dec = "FAIL";
    else if (/\bpass/.test(t)) d.dec = "PASS";
    return { n: "qc", d };
  }
  if (/\bch(amber)?\s*-?0?[1-4]\b|temp/.test(t)) {
    const c = t.match(/ch(?:amber)?\s*-?0?([1-4])/),
      m = t.match(/(-\d+\.?\d*)/);
    if (c) d.chamber = "CH-0" + c[1];
    if (m) d.temp = parseFloat(m[1]);
    return { n: "temp", d };
  }
  if (/waste|shell|scrap|effluent|trim/.test(t)) {
    if (q) d.qty = +q[1];
    return { n: "waste", d };
  }
  if (/order/.test(t)) {
    if (mt) d.mt = +mt[1];
    const u = t.match(/\$\s*(\d+\.?\d*)/);
    if (u) d.usd = +u[1];
    const c = s.match(/for\s+([A-Za-z ]+?)(?:\s+\d|\s*$)/);
    if (c) d.customer = c[1].trim();
    if (sp) d.product = SKU.find((x) => x.startsWith(sp.split(" ")[0]));
    return { n: "order", d };
  }
  if (/bought|received|purchase|buy|landed|lot/.test(t) || q) {
    if (q) d.qty = +q[1];
    if (sp) d.species = sp;
    const r = t.match(/(?:@|at|rate)\s*(?:₹|rs\.?)?\s*(\d+\.?\d*)/);
    if (r) d.rate = +r[1];
    const f = s.match(/from\s+([A-Za-z ]+?)(?:\s+(?:at|@)|\s*$)/i);
    if (f) d.supplier = f[1].trim();
    return { n: "purchase", d };
  }
  return null;
}
