// Made-up access profiles for the audit demo. A seeded generator keeps the
// data the same on every load, so screenshots and the demo always match.

const FIRST = ["Avery", "Jordan", "Maya", "Luis", "Priya", "Darnell", "Sofia", "Ethan", "Keisha", "Omar",
  "Grace", "Marcus", "Lena", "Andre", "Nia", "Caleb", "Rosa", "Imani", "Victor", "Hana"];
const LAST = ["Brooks", "Nguyen", "Carter", "Ramirez", "Patel", "Hayes", "Okafor", "Bennett", "Morales", "Kim",
  "Foster", "Grant", "Silva", "Reed", "Coleman", "Ortiz", "Walsh", "Hughes", "Diaz", "Price"];

export const OFFICES = ["Dallas", "Houston", "Phoenix", "Tulsa", "Remote"];
export const DEPARTMENTS = ["Leisure Travel", "Corporate Travel", "Group Sales", "Travel Accounting"];
export const KEYWORDS = [
  { code: "TKT", label: "Issue tickets" },
  { code: "QUE", label: "Work queues" },
  { code: "EXC", label: "Exchanges" },
  { code: "RFD", label: "Refunds" },
  { code: "PRF", label: "Traveler profiles" },
  { code: "RPT", label: "Sales reports" },
  { code: "ADM", label: "Admin settings" },
];

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const pick = (rand, list) => list[Math.floor(rand() * list.length)];

function isoDate(rand, fromDays, toDays) {
  const base = new Date(Date.UTC(2026, 11, 1));
  const offset = fromDays + Math.floor(rand() * (toDays - fromDays));
  base.setUTCDate(base.getUTCDate() - offset);
  return base.toISOString().slice(0, 10);
}

function buildProfiles(count) {
  const rand = seeded(2026);
  return Array.from({ length: count }, (_, i) => {
    const department = pick(rand, DEPARTMENTS);
    const keywords = KEYWORDS.filter((k) => {
      if (k.code === "ADM") return rand() < 0.08;
      if (department === "Travel Accounting") return ["RFD", "RPT", "EXC"].includes(k.code) && rand() < 0.8;
      return rand() < 0.55;
    }).map((k) => k.code);
    const active = rand() > 0.15;
    const history = Array.from({ length: 1 + Math.floor(rand() * 3) }, () => ({
      date: isoDate(rand, 10, 400),
      change: rand() > 0.5 ? `Added ${pick(rand, KEYWORDS).code}` : `Removed ${pick(rand, KEYWORDS).code}`,
    })).sort((a, b) => b.date.localeCompare(a.date));

    return {
      id: `P-${String(1040 + i * 7).padStart(5, "0")}`,
      // Spread first and last names evenly so the list reads like a real team.
      name: `${FIRST[i % FIRST.length]} ${LAST[(i * 7 + Math.floor(i / FIRST.length) * 3 + 3) % LAST.length]}`,
      office: pick(rand, OFFICES),
      department,
      status: active ? "Active" : "Inactive",
      keywords: keywords.length ? keywords : ["QUE"],
      lastChange: history[0].date,
      history,
    };
  });
}

export const profiles = buildProfiles(48);
