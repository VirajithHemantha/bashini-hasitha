export const INVITATION = {
  couple: {
    bride: "භාෂිණී",
    groom: "හසිත",
    brideFull: "භාෂිණී වනසිංහ",
    groomFull: "හසිත වාසල",
    brideEn: "Bashini",
    groomEn: "Hasitha",
  },
  parents: {
    bride: "රණවීර වනසිංහ මහතාගේ සහ නිල්මිණී ජයසූරිය මහත්මියගේ ආදරණීය දියණිය වන",
    groom: "කරුණාතිලක වාසල මහතාගේ සහ ඩබ්ලිව්. එම්. පේමානන්දනී මහත්මියගේ ආදරණීය පුත් වන",
  },
  date: {
    displayNumeric: "14 . 01 . 2027",
    displayLong: "වර්ෂ 2027 ක් වූ ජනවාරි මස 14 වන බ්‍රහස්පතින්දා",
    countdownTarget: "2027-01-14T09:30:00+05:30",
  },
  time: {
    ceremonyStart: "පෙ.ව. 9:30",
    ceremonyEnd: "ප.ව. 3:30",
    poruwa: "පෙ.ව. 9:30",
  },
  venue: {
    name: "අමායා හිල්ස්",
    city: "මහනුවර",
    mapQuery: "Amaya Hills, Kandy, Sri Lanka",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Amaya+Hills+Kandy+Sri+Lanka",
    mapEmbedUrl: "https://maps.google.com/maps?q=Amaya+Hills+Kandy+Sri+Lanka&z=14&output=embed",
  },
  /** WhatsApp numbers in international format (no + or leading zeros). */
  whatsappContacts: [
    { name: "Bashini", display: "+33 6 51 76 48 29", number: "33651764829" },
    { name: "Hasitha", display: "071 088 5948", number: "94710885948" },
  ],
  rsvpContacts: ["රණවීර මහතා - 070 313 0134"] as string[],
  /** English text shown on the website. */
  en: {
    parentsBride: "Daughter of Mr. Ranaweera Wanasingha & Mrs. Nilmini Jayasooriya",
    parentsGroom: "Son of Mr. Karunathilaka Wasala & Mrs. W. M. Pemanandani",
    dateLong: "Thursday, 14th January 2027",
    time: "From 09:30 AM to 03:30 PM",
    poruwa: "Poruwa Ceremony at 09:30 AM",
    venue: "Amaya Hills, Kandy",
    rsvpContacts: [] as string[],
    /** Optional RSVP deadline shown under "kindly respond", e.g. "December 31, 2026". Leave empty to hide. */
    rsvpBy: "",
  },
};

/* ---------------- Guest personalisation ---------------- */

export const PREFIXES = ["Mr.", "Mrs.", "Miss", "Mr. & Mrs.", "Family", "Dear"] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combine prefix + name. "Dear" is NOT added to the name: the greeting
 * already starts with "Dear", so it only selects the greeting style.
 */
export function buildDisplayName(prefix: Prefix, name: string): string {
  const n = name.trim().replace(/\s+/g, " ");
  if (!n) return "";
  switch (prefix) {
    case "Family":
      return `${n} and Family`;
    case "Dear":
      return n;
    default:
      return `${prefix} ${n}`;
  }
}

/** {baseURL}/{displayName} — slashes stripped, everything URL-encoded. */
export function buildInviteUrl(baseUrl: string, displayName: string): string {
  const safe = displayName.replace(/[/\\?#]/g, " ").replace(/\s+/g, " ").trim();
  return `${baseUrl.replace(/\/$/, "")}/${encodeURIComponent(safe)}`;
}

/** Read the guest's display name from the URL path (or ?to= for old links). */
export function readGuestFromUrl(): string | null {
  const seg = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (seg && seg.toLowerCase() !== "admin" && !seg.includes("/")) {
    try {
      const name = decodeURIComponent(seg).trim();
      if (name) return name;
    } catch {
      return seg;
    }
  }
  return new URLSearchParams(window.location.search).get("to");
}

export function buildMessage(displayName: string, link: string): string {
  const { brideEn, groomEn } = INVITATION.couple;
  return `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${groomEn} & ${brideEn}`;
}
