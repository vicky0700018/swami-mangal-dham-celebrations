import { useSyncExternalStore } from "react";

export type EventItem = { id: string; title: string; subtitle: string; image: string; short: string; description: string };
export type GalleryItem = { id: string; title: string; category: string; image: string };
export type Facility = { id: string; title: string; image: string; description: string };
export type EnquiryStatus = "New" | "Contacted" | "Confirmed" | "Closed";
export type Enquiry = { id: string; name: string; phone: string; eventType: string; date: string; guests: string; message: string; status: EnquiryStatus; createdAt: string };
export type Highlight = { id: string; title: string; text: string };
export type Content = {
  heroTitle: string; heroSubtitle: string; welcomeTitle: string; welcomeText: string;
  aboutIntro: string; aboutVision: string; aboutCommitment: string; aboutExperiences: string;
  ctaTitle: string; ctaText: string; highlights: Highlight[];
};
export type Contact = { phone1: string; phone2: string; whatsapp: string; address: string; instagram: string; mapQuery: string };
export type Settings = { siteTitle: string; logoUrl: string; heroImage: string; footerText: string; facebook: string; youtube: string };
export type Data = { events: EventItem[]; gallery: GalleryItem[]; facilities: Facility[]; enquiries: Enquiry[]; content: Content; contact: Contact; settings: Settings };

const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`;
export const IMG = {
  hero: "/images/hero-mandap.jpg",
  stage: "/images/wedding-stage.jpg",
  haldi: "/images/haldi.jpg",
  wedding1: U("photo-1583939003579-730e3918a45a"),
  wedding2: U("photo-1606800052052-a08af7148866"),
  wedding3: U("photo-1587271407850-8d438ca9fdf2"),
  engagement: U("photo-1515934751635-c81c6bc9a2d8"),
  birthday: U("photo-1530103862676-de8c9debad1d"),
  birthday2: U("photo-1464349095431-e9a21285b5f3"),
  naming: U("photo-1519689680058-324335c77eba"),
  cultural: U("photo-1514525253161-7a46d19cd819"),
  family: U("photo-1511895426328-dc8714191300"),
  decor1: U("photo-1519741497674-611481863552"),
  decor2: U("photo-1478146896981-b80fe463b330"),
  decor3: U("photo-1464366400600-7168b8af9bc3"),
  hall: U("photo-1519167758481-83f550bb49b3"),
};
export const FALLBACKS = [IMG.hero, IMG.stage, IMG.haldi];
export const EVENT_TYPES = ["Wedding (Lagna)", "Engagement (Sakarpuda)", "Haldi Ceremony", "Birthday Celebration", "Naming Ceremony (Namakaran)", "Cultural Program", "Family Function", "Other Gathering"];
export const GALLERY_CATEGORIES = ["Weddings", "Engagement", "Haldi", "Birthday Celebrations", "Cultural Events", "Venue & Decorations"];

const ev = (id: string, title: string, subtitle: string, image: string, short: string, description: string): EventItem => ({ id, title, subtitle, image, short, description });

export const DEFAULTS: Data = {
  events: [
    ev("wedding", "Wedding Celebrations", "Lagna", IMG.stage, "Grand, graceful weddings rooted in tradition.", "Begin your new journey with a wedding that honours every ritual — from the sacred pheras beneath a beautifully decorated mandap to a joyous reception with family and friends. Our celebration spaces are arranged to bring your vision of the perfect Lagna to life."),
    ev("engagement", "Engagement Ceremonies", "Sakarpuda", IMG.engagement, "A sweet beginning, celebrated beautifully.", "Mark the promise of togetherness with an elegant Sakarpuda. Exchange rings, sweets and blessings in a warm setting designed for intimate family moments and joyful photographs."),
    ev("haldi", "Haldi Functions", "Haldi Ceremony", IMG.haldi, "Bright, playful and full of colour.", "Celebrate the vibrant Haldi with marigold yellows, music and laughter. A cheerful setting where families come together for one of the most loved pre-wedding traditions."),
    ev("birthday", "Birthday Parties", "Birthday Celebrations", IMG.birthday, "Joyful celebrations for every age.", "From a child's first birthday to a milestone celebration for elders, create memories with themed decoration, cake moments and space for the whole family to celebrate."),
    ev("naming", "Naming Ceremonies", "Namakaran", IMG.naming, "Welcome your little one with blessings.", "Celebrate the arrival of your newborn with a traditional Namakaran ceremony, surrounded by loved ones, rituals and blessings in a calm, family-friendly atmosphere."),
    ev("cultural", "Cultural Programs", "Cultural Events", IMG.cultural, "Stages for music, dance and tradition.", "Host community gatherings, cultural evenings, festival celebrations and performances in a setting that brings people together around shared traditions."),
    ev("family", "Family Functions", "Family & Social Gatherings", IMG.family, "Every family milestone, celebrated together.", "Anniversaries, pujas, get-togethers and traditional or social gatherings — a welcoming venue for occasions big and small, where families feel at home."),
  ],
  gallery: [
    ["Mandap at Dusk", "Weddings", IMG.hero], ["Reception Stage", "Weddings", IMG.stage], ["Wedding Rituals", "Weddings", IMG.wedding1],
    ["Bridal Moments", "Weddings", IMG.wedding2], ["Wedding Blessings", "Weddings", IMG.wedding3], ["Ring Ceremony", "Engagement", IMG.engagement],
    ["Haldi Setup", "Haldi", IMG.haldi], ["Birthday Decor", "Birthday Celebrations", IMG.birthday], ["Cake Moments", "Birthday Celebrations", IMG.birthday2],
    ["Cultural Evening", "Cultural Events", IMG.cultural], ["Floral Arrangements", "Venue & Decorations", IMG.decor1], ["Table Settings", "Venue & Decorations", IMG.decor2],
    ["Celebration Lights", "Venue & Decorations", IMG.decor3], ["Decorated Hall", "Venue & Decorations", IMG.hall],
  ].map(([title, category, image], i) => ({ id: `g${i}`, title: title!, category: category!, image: image! })),
  facilities: [
    { id: "f1", title: "Celebration Spaces", image: IMG.hall, description: "Spaces that can be arranged for ceremonies, receptions and family gatherings. Please contact us to discuss your event's requirements." },
    { id: "f2", title: "Stage & Mandap Setup", image: IMG.stage, description: "A setting for wedding stages, mandaps and ceremony backdrops, arranged to suit your celebration." },
    { id: "f3", title: "Decoration Arrangements", image: IMG.decor1, description: "Floral and themed decoration arrangements can be planned for your occasion. Details shared on enquiry." },
    { id: "f4", title: "Highway-side Location", image: IMG.hero, description: "Located at Thamkewadi Phata on the Kolhapur–Ratnagiri Highway, convenient for guests travelling from nearby towns." },
    { id: "f5", title: "Family-Friendly Environment", image: IMG.family, description: "A warm, welcoming atmosphere suited to guests of every age, from children to elders." },
  ],
  enquiries: [
    { id: "e1", name: "Rohit Patil", phone: "9822000001", eventType: "Wedding (Lagna)", date: "2027-01-18", guests: "400", message: "Looking for wedding dates in January. Please share details.", status: "New", createdAt: "2026-12-01T10:30:00.000Z" },
    { id: "e2", name: "Snehal Jadhav", phone: "9822000002", eventType: "Engagement (Sakarpuda)", date: "2026-12-20", guests: "150", message: "Small engagement function for family.", status: "Contacted", createdAt: "2026-11-28T08:10:00.000Z" },
    { id: "e3", name: "Amol Kulkarni", phone: "9822000003", eventType: "Naming Ceremony (Namakaran)", date: "2026-12-27", guests: "80", message: "", status: "Confirmed", createdAt: "2026-11-25T13:45:00.000Z" },
  ],
  content: {
    heroTitle: "Celebrate Life's Beautiful Moments at Swami Mangal Dham",
    heroSubtitle: "An elegant destination for weddings, engagements, family celebrations and cultural events on the Kolhapur–Ratnagiri Highway.",
    welcomeTitle: "Where Traditions Meet Timeless Celebrations",
    welcomeText: "Swami Mangal Dham is a celebration venue in Kolhapur district, created for the moments families remember forever. From the sacred rituals of a Lagna to the laughter of a Haldi and the joy of a birthday, every occasion finds a graceful home here.",
    aboutIntro: "Swami Mangal Dham is an event venue and wedding destination at Thamkewadi Phata, on the Kolhapur–Ratnagiri Highway. We host weddings, engagements, haldi ceremonies, naming ceremonies, birthdays, cultural programs and family functions.",
    aboutVision: "To be a place where families across the region come together to celebrate life's most meaningful occasions with dignity, warmth and joy.",
    aboutCommitment: "We are committed to a welcoming atmosphere, thoughtful arrangements and attentive coordination, so hosts can focus on their guests and their celebration.",
    aboutExperiences: "Every celebration carries its own customs. Whether traditional rituals or a modern social gathering, we work with you to shape an experience that feels personal.",
    ctaTitle: "Let's Make Your Celebration Special",
    ctaText: "Share a few details about your occasion and our team will get in touch to help you plan.",
    highlights: [
      { id: "h1", title: "Celebration Spaces", text: "Settings that adapt to ceremonies, receptions and gatherings." },
      { id: "h2", title: "Beautiful Event Arrangements", text: "Decor and arrangements shaped around your occasion." },
      { id: "h3", title: "Family-Friendly Environment", text: "A warm atmosphere for guests of every generation." },
      { id: "h4", title: "Traditional Celebrations", text: "A natural home for rituals and customs." },
      { id: "h5", title: "Memorable Wedding Experiences", text: "Moments your family will cherish for years." },
    ],
  },
  contact: {
    phone1: "7498422234", phone2: "9860807743", whatsapp: "917498422234",
    address: "Thamkewadi Phata, Kolhapur–Ratnagiri Highway, Gogave–Bambavade, Taluka Shahuwadi, Kolhapur, Maharashtra, India",
    instagram: "", mapQuery: "Thamkewadi Phata, Bambavade, Shahuwadi, Kolhapur",
  },
  settings: { siteTitle: "Swami Mangal Dham", logoUrl: "", heroImage: IMG.hero, footerText: "An elegant venue for weddings, engagements, family celebrations and cultural events near Kolhapur.", facebook: "", youtube: "" },
};

const KEY = "smd-data-v1";
let cache: Data | null = null;
const listeners = new Set<() => void>();
function read(): Data {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Data>) } : DEFAULTS;
  } catch { cache = DEFAULTS; }
  return cache;
}
export function setData(fn: (d: Data) => Data) {
  cache = fn(read());
  localStorage.setItem(KEY, JSON.stringify(cache));
  listeners.forEach((l) => l());
}
export function resetData() { cache = DEFAULTS; localStorage.removeItem(KEY); listeners.forEach((l) => l()); }
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };
export function useData(): Data { return useSyncExternalStore(subscribe, read, () => DEFAULTS); }
export const uid = () => Math.random().toString(36).slice(2, 10);

export function addEnquiry(e: Omit<Enquiry, "id" | "status" | "createdAt">) {
  setData((d) => ({ ...d, enquiries: [{ ...e, id: uid(), status: "New", createdAt: new Date().toISOString() }, ...d.enquiries] }));
}

export const ADMIN = { user: "supportswamimangal@gmail.com", pass: "Swami@#2004" };
const SKEY = "smd-admin-session";
export const isLoggedIn = () => typeof window !== "undefined" && localStorage.getItem(SKEY) === "1";
export function login(u: string, p: string) { if (u.trim() === ADMIN.user && p === ADMIN.pass) { localStorage.setItem(SKEY, "1"); return true; } return false; }
export function logout() { localStorage.removeItem(SKEY); }
export const waLink = (num: string, msg = "Hello Swami Mangal Dham, I would like to enquire about booking the venue for an event.") => `https://wa.me/${num.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
