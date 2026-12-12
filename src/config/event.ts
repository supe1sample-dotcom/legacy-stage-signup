import logoAsset from "@/assets/legacy-logo.jpg.asset.json";
import djImage from "@/assets/dj.webp";

/**
 * The single source of truth for everything the site shows.
 * Leave a value null or a list empty until the organizers confirm it:
 * sections hide what is not configured instead of inventing it.
 */

export type RegistrationStatus = "opening-soon" | "open" | "closed";

export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select";
  required: boolean;
  maxLength: number;
  placeholder: string;
  options: string[];
  /** Show (and validate) this field only when another field has this value. */
  showWhen: { field: string; equals: string } | null;
};

export type Activity = {
  id: string;
  name: string;
  description: string;
  participation: string;
  eligibility: string | null;
  rules: string[];
  deadline: string | null;
  image: string | null;
  /** null means the activity needs no registration. */
  registration: RegistrationStatus | null;
};

export type Experience = {
  title: string;
  description: string;
  details: string | null;
  image: string;
  alt: string;
};

export type GalleryItem = { src: string; alt: string; width: number; height: number };

export type Announcement = {
  title: string;
  date: string;
  description: string;
  image: string | null;
  action: { label: string; href: string } | null;
};

export type ScheduleEntry = { time: string; title: string };
export type Faq = { question: string; answer: string };

const experiences: Experience[] = [
  {
    title: "Music & DJ",
    description: "A live DJ set to carry the celebration, from the first track to the last dance.",
    details: null,
    image: djImage,
    alt: "A DJ console lit in warm gold against a dark burgundy stage",
  },
];

const activities: Activity[] = [
  {
    id: "dance",
    name: "Dance",
    description: "Take the stage with a dance performance, on your own or with your group.",
    participation: "Solo or group",
    eligibility: null,
    rules: [],
    deadline: null,
    image: null,
    registration: "open",
  },
  {
    id: "singing",
    name: "Singing",
    description: "Perform a song for the batch, on your own or with your group.",
    participation: "Solo or group",
    eligibility: null,
    rules: [],
    deadline: null,
    image: null,
    registration: "open",
  },
];

export const OTHER_ACTIVITY = "Other act";

/** One common form for every activity. */
const registrationFields: FieldConfig[] = [
  {
    name: "participantName",
    label: "Your name",
    type: "text",
    required: true,
    maxLength: 80,
    placeholder: "Full name",
    options: [],
    showWhen: null,
  },
  {
    name: "classSection",
    label: "Class and section",
    type: "text",
    required: true,
    maxLength: 20,
    placeholder: "e.g. 12 B",
    options: [],
    showWhen: null,
  },
  {
    name: "activity",
    label: "Activity",
    type: "select",
    required: true,
    maxLength: 40,
    placeholder: "Choose an activity",
    options: [...activities.filter((a) => a.registration !== null).map((a) => a.name), OTHER_ACTIVITY],
    showWhen: null,
  },
  {
    name: "actDescription",
    label: "What is your act?",
    type: "text",
    required: true,
    maxLength: 120,
    placeholder: "Tell us what you would like to perform",
    options: [],
    showWhen: { field: "activity", equals: OTHER_ACTIVITY },
  },
  {
    name: "participation",
    label: "Solo or group",
    type: "select",
    required: true,
    maxLength: 10,
    placeholder: "Choose one",
    options: ["Solo", "Group"],
    showWhen: null,
  },
  {
    name: "teamName",
    label: "Group name",
    type: "text",
    required: true,
    maxLength: 80,
    placeholder: "Name of your group",
    options: [],
    showWhen: { field: "participation", equals: "Group" },
  },
  {
    name: "teamMembers",
    label: "Group members",
    type: "textarea",
    required: true,
    maxLength: 600,
    placeholder: "One name per line, with class and section",
    options: [],
    showWhen: { field: "participation", equals: "Group" },
  },
  {
    name: "contact",
    label: "Instagram handle or phone number",
    type: "text",
    required: true,
    maxLength: 60,
    placeholder: "So the organizers can reach you",
    options: [],
    showWhen: null,
  },
  {
    name: "notes",
    label: "Anything we should know",
    type: "textarea",
    required: false,
    maxLength: 400,
    placeholder: "Song, style or special requirements (optional)",
    options: [],
    showWhen: null,
  },
];

const schedule: ScheduleEntry[] = [{ time: "12:00 PM", title: "Event Begins" }];
const gallery: GalleryItem[] = [];
const announcements: Announcement[] = [];
const venuePhotos: GalleryItem[] = [];
const venueFacilities: string[] = [];
const passInclusions: string[] = [];

const nullableText = (value: string): string | null => (value === "" ? null : value);

export const eventConfig = {
  name: "LEGACY",
  subtitle: "The Final Chapter",
  edition: "2026",
  school: "MGM School",
  batch: "2026–27",
  tagline: "One Last Day. A Lifetime of Memories.",
  logo: logoAsset.url,
  /** ISO start with the Asia/Kolkata offset. */
  startsAt: "2026-12-21T12:00:00+05:30",
  endsAt: nullableText(""),
  /** Set true once the organizers confirm the event has concluded. */
  concluded: false,
  timezone: "Asia/Kolkata",
  dateLabel: "21 December 2026",
  dayLabel: "21 December",
  timeLabel: "12 PM onwards",
  venue: {
    name: "Empyrean",
    address: nullableText(""),
    mapsUrl: nullableText(""),
    facilities: venueFacilities,
    photos: venuePhotos,
  },
  instagram: {
    handle: "@_legacy_2k26",
    profileUrl: "https://www.instagram.com/_legacy_2k26/",
    messageUrl: "https://ig.me/m/_legacy_2k26",
    followers: nullableText(""),
  },
  pass: {
    price: nullableText(""),
    inclusions: passInclusions,
    availability: nullableText(""),
  },
  experiences,
  activities,
  registration: {
    fields: registrationFields,
    /** Shown on the confirmation screen. */
    requiresApproval: true,
  },
  schedule,
  gallery,
  announcements,
  faqs: [
    {
      question: "When is LEGACY taking place?",
      answer: "LEGACY takes place on 21 December 2026, from 12 PM onwards.",
    },
    {
      question: "Where is the farewell?",
      answer: "At Empyrean. The exact location will be shared by the organizers.",
    },
    {
      question: "How can I purchase a pass?",
      answer:
        "Passes are handed out personally by the organizers. Message @_legacy_2k26 on Instagram to secure yours. Entry is confirmed only by the organizers.",
    },
    {
      question: "How can I register for an activity?",
      answer:
        "Open the What's On section, choose an activity and fill in the registration form. The same form covers every activity.",
    },
    {
      question: "Is activity registration the same as an entry pass?",
      answer:
        "No. Registering for an activity does not give you entry. You still need a pass from the organizers.",
    },
    { question: "What is the dress code?", answer: "To be announced." },
    { question: "What does the pass include?", answer: "To be announced." },
    {
      question: "Who can attend?",
      answer:
        "LEGACY is the farewell for Class 12 students of MGM School, batch 2026–27. Entry is confirmed only by the organizers.",
    },
    {
      question: "How can I contact the organizers?",
      answer: "Message @_legacy_2k26 on Instagram.",
    },
  ] satisfies Faq[],
};

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "events", label: "Events" },
  { id: "venue", label: "Venue" },
  { id: "gallery", label: "Gallery" },
];
