import { SPECIES, SKUS } from "./parse";
import { LAST_ID } from "./base";

export const NUMERIC = ["qty", "rate", "mt", "usd", "temp"];
const FLAGS = { Germany: "🇩🇪", USA: "🇺🇸", Japan: "🇯🇵", Norway: "🇳🇴" };
const now = () =>
  new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
const nextId = (key, prefix, records) =>
  prefix +
  String((LAST_ID[key] || 0) + records[key].length + 1).padStart(4, "0");
const inr = (n) =>
  n >= 1e7
    ? `₹${(n / 1e7).toFixed(2)}Cr`
    : n >= 1e5
      ? `₹${(n / 1e5).toFixed(1)}L`
      : `₹${Math.round(n).toLocaleString("en-IN")}`;

// Each save() returns: table row, activity text, bot reply.
export const FLOWS = {
  purchase: {
    label: "🐟 New purchase",
    key: "lots",
    fields: [
      ["species", "Which species?", SPECIES],
      ["qty", "Quantity landed (kg)?"],
      ["rate", "Rate per kg (₹)?"],
      [
        "supplier",
        "Supplier?",
        ["Rajan Fisheries", "Coastal Aqua", "Bay Catchers"],
      ],
    ],
    save: (d, r) => {
      const id = nextId("lots", "PL-", r);
      const landed = (d.rate * 1.057).toFixed(2);
      return {
        cells: [
          id,
          d.species,
          ["A", "blue"],
          d.qty.toLocaleString("en-IN"),
          d.rate.toFixed(2),
          landed,
          ["Pending QC", "amber"],
        ],
        feed: `Procurement ${id}: ${d.qty} kg ${d.species} from ${d.supplier} @ ₹${d.rate}/kg`,
        reply: `✅ Lot ${id} added. Est. landed ≈ ₹${landed}/kg.`,
      };
    },
  },
  order: {
    label: "📦 New export order",
    key: "orders",
    fields: [
      [
        "customer",
        "Customer name?",
        ["Seafresh GmbH", "Bluewaters LLC", "Nordic Fish AS"],
      ],
      ["country", "Country?", Object.keys(FLAGS)],
      ["product", "Product?", SKUS],
      ["mt", "Quantity (MT)?"],
      ["usd", "Rate ($/kg)?"],
    ],
    save: (d, r) => {
      const id = nextId("orders", "ORD-", r);
      const value = inr(d.mt * 1000 * d.usd * 82.4);
      return {
        cells: [
          id,
          d.customer,
          FLAGS[d.country] || d.country,
          d.product,
          d.mt,
          `$${d.usd.toFixed(2)}`,
          value,
          "—",
          "—",
          ["Awaiting LC", "amber"],
          "Pending",
        ],
        feed: `Order ${id} created: ${d.customer} · ${d.mt} MT ${d.product}`,
        reply: `✅ Order ${id} created, ≈ ${value}. Status: Awaiting LC.`,
      };
    },
  },
  temp: {
    label: "🌡️ Log temperature",
    key: "temps",
    fields: [
      ["chamber", "Which chamber?", ["CH-01", "CH-02", "CH-03", "CH-04"]],
      ["temp", "Temperature reading (°C)?"],
    ],
    save: (d) => {
      const high = d.temp > -20;
      return {
        cells: high
          ? [
              `Today ${now()}`,
              d.chamber,
              `${d.temp}°C`,
              "-22°C",
              "—",
              ["Ongoing", "amber"],
            ]
          : null,
        feed: `${d.chamber} temp logged: ${d.temp}°C`,
        tone: high ? "warn" : "",
        reply: high
          ? `⚠️ ${d.chamber} at ${d.temp}°C is above the -20°C limit. Alert logged.`
          : `✅ ${d.chamber} reading ${d.temp}°C is within range.`,
      };
    },
  },
  gate: {
    label: "🔐 Gate pass",
    key: "gates",
    fields: [
      ["vehicle", "Vehicle number?"],
      ["driver", "Driver name?"],
      [
        "purpose",
        "Purpose?",
        [
          "Raw Material In",
          "HLSO Dispatch",
          "Ice Delivery",
          "Equipment (Returnable)",
        ],
      ],
      ["dir", "Direction?", ["IN", "OUT"]],
    ],
    save: (d, r) => {
      const id = nextId("gates", "GP-", r);
      const inward = d.dir.toUpperCase() === "IN";
      return {
        cells: [
          id,
          d.vehicle,
          d.driver,
          d.purpose,
          [d.dir, inward ? "teal" : "blue"],
          now(),
          [inward ? "Entered" : "Exited", "green"],
        ],
        feed: `Gate pass ${id}: ${d.vehicle} ${d.dir}`,
        reply: `✅ Gate pass ${id} issued for ${d.vehicle}.`,
      };
    },
  },
  waste: {
    label: "♻️ Log waste",
    key: "waste",
    fields: [
      ["cat", "Category?", ["By-Product", "Solid Waste", "Effluent"]],
      ["sub", "What type? (e.g. Shrimp Shell & Head)"],
      ["qty", "Quantity (kg)?"],
      [
        "disp",
        "Disposal method?",
        ["Sold to fishmeal plant", "Recycler", "Approved disposal facility"],
      ],
    ],
    save: (d) => ({
      cells: [
        [
          d.cat,
          { "By-Product": "teal", "Solid Waste": "amber", Effluent: "red" }[
            d.cat
          ] || "gray",
        ],
        d.sub,
        "—",
        `${d.qty} kg`,
        d.disp,
        "—",
        ["Pending", "amber"],
      ],
      feed: `Waste logged: ${d.qty} kg ${d.sub}`,
      reply: `✅ Logged ${d.qty} kg of ${d.sub}.`,
    }),
  },
  qc: {
    label: "🔬 QC test",
    key: "qc",
    fields: [
      ["lot", "Batch / Lot? (e.g. PL-0312)"],
      [
        "param",
        "Parameter?",
        ["TPC", "Salmonella", "SO₂", "Coliform", "Sensory"],
      ],
      ["result", "Result?"],
      ["dec", "Decision?", ["PASS", "FAIL", "PENDING"]],
    ],
    save: (d, r) => {
      const id = nextId("qc", "QC-", r);
      const dec = d.dec.toUpperCase();
      return {
        cells: [
          id,
          d.lot,
          "Lab",
          d.param,
          d.result,
          "—",
          [dec, { PASS: "green", FAIL: "red" }[dec] || "amber"],
        ],
        feed: `QC ${id} on ${d.lot}: ${d.param} → ${dec}`,
        tone: dec === "FAIL" ? "crit" : "",
        reply: `${dec === "FAIL" ? "⛔" : "✅"} Test ${id} recorded (${dec}).`,
      };
    },
  },
};
export const timeNow = now;
