// Made-up access profiles for the audit demo. A seeded generator keeps the
// data the same on every load, so screenshots and the demo always match.

const FIRST = ["Avery", "Jordan", "Maya", "Luis", "Priya", "Darnell", "Sofia", "Ethan", "Keisha", "Omar",
  "Grace", "Marcus", "Lena", "Andre", "Nia", "Caleb", "Rosa", "Imani", "Victor", "Hana"];
const LAST = ["Brooks", "Nguyen", "Carter", "Ramirez", "Patel", "Hayes", "Okafor", "Bennett", "Morales", "Kim",
  "Foster", "Grant", "Silva", "Reed", "Coleman", "Ortiz", "Walsh", "Hughes", "Diaz", "Price"];
const EDITORS = ["J. Lopez", "M. Chen", "T. Brooks", "S. Rivera"];

export const OFFICES = ["Dallas", "Houston", "Phoenix", "Tulsa", "Remote"];
export const DEPARTMENTS = ["Leisure Travel", "Corporate Travel", "Group Sales", "Travel Accounting"];
export const DUTY_CODES = [
  { code: "4", label: "Agent" },
  { code: "5", label: "Senior agent" },
  { code: "9", label: "Supervisor" },
];
export const KEYWORDS = [
  { code: "TKT", label: "Issue tickets", note: "Lets the agent issue and reissue air tickets." },
  { code: "QUE", label: "Work queues", note: "Lets the agent open and work booking queues." },
  { code: "EXC", label: "Exchanges", note: "Lets the agent exchange an issued ticket." },
  { code: "RFD", label: "Refunds", note: "Lets the agent process ticket refunds." },
  { code: "PRF", label: "Traveler profiles", note: "Lets the agent create and edit traveler profiles." },
  { code: "RPT", label: "Sales reports", note: "Lets the agent run office sales reports." },
  { code: "ADM", label: "Admin settings", note: "Managerial: changes office settings and other users' access.", admin: true },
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

// History rows read as full sentences, the way an audit screen shows them.
function historyRow(rand) {
  const roll = rand();
  const kw = pick(rand, KEYWORDS).code;
  let action = `Keyword ${kw} added`;
  if (roll > 0.75) action = "Status changed from Active to Inactive";
  else if (roll > 0.55) action = `Keyword ${kw} removed`;
  else if (roll > 0.45) action = "Duty code changed from 4 to 5";
  return { date: isoDate(rand, 10, 400), user: pick(rand, EDITORS), action };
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
    const created = isoDate(rand, 400, 1200);
    const history = Array.from({ length: 1 + Math.floor(rand() * 3) }, () => historyRow(rand)).sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    const finalKeywords = keywords.length ? keywords : ["QUE"];

    return {
      id: `P-${String(1040 + i * 7).padStart(5, "0")}`,
      // Spread first and last names evenly so the list reads like a real team.
      name: `${FIRST[i % FIRST.length]} ${LAST[(i * 7 + Math.floor(i / FIRST.length) * 3 + 3) % LAST.length]}`,
      office: pick(rand, OFFICES),
      department,
      dutyCode: finalKeywords.includes("ADM") ? "9" : pick(rand, ["4", "4", "5"]),
      status: active ? "Active" : "Inactive",
      keywords: finalKeywords,
      admin: finalKeywords.includes("ADM"),
      created,
      createdBy: pick(rand, EDITORS),
      lastChange: history[0].date,
      modifiedBy: history[0].user,
      history,
    };
  });
}

export const profiles = buildProfiles(48);
export const LAST_REFRESH = "2026-12-01";
