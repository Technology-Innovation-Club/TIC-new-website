export type EventKind =
  | "kickoff"
  | "hackathon"
  | "talk"
  | "visit"
  | "workshop"
  | "career"
  | "social"
  | "academic";

export interface DetailSection {
  title: string;
  points: string[];
}

export interface ExternalHackathon {
  name: string;
  url: string;
  description: string;
  status: string;
  deadline: string;
  format: string;
}

export interface ScheduleItem {
  id: string;
  label: string;
  short: string;
  date: string;
  title: string;
  kind: EventKind;
  summary: string;
  when?: string;
  where?: string;
  details?: DetailSection[];
  note?: string;
  hackathons?: ExternalHackathon[];
}

export interface Phase {
  id: string;
  kicker: string;
  title: string;
  date: string;
  blurb: string;
}

export const PARTNER_EMAIL = "tech.innovation.club@pau.edu.ng";

export const TENTATIVE_NOTE = "* Tentative date. It can change.";

export const PAU_CALENDAR_URL = "https://pau.edu.ng/life/calendar/";

export const DATES_CHECKED = "27 Dec 2026";

export const KIND_LABELS: Record<EventKind, string> = {
  kickoff: "Welcome",
  hackathon: "Hackathon",
  talk: "Talk",
  visit: "Company visit",
  workshop: "Workshop",
  career: "Opportunities",
  social: "Community",
  academic: "Academic",
};

export const PHASES: Phase[] = [
  {
    id: "weeks",
    kicker: "Weeks 1-12",
    title: "Activity weeks",
    date: "Mon 18 Jan - Sat 10 Apr*",
    blurb: "One activity each week, from the welcome event to the games night.",
  },
  {
    id: "study-period",
    kicker: "Study period",
    title: "No TIC activities",
    date: "Mon 12 - Fri 30 Apr*",
    blurb: "PAU lectures continue. TIC pauses so members can focus on classes and exam prep.",
  },
  {
    id: "week-13",
    kicker: "Week 13",
    title: "Revision week",
    date: "Mon 3 - Fri 7 May*",
    blurb: "Lecture-free. Everyone prepares for exams.",
  },
  {
    id: "exams",
    kicker: "Weeks 14-15",
    title: "Exams",
    date: "Sat 8 - Fri 21 May*",
    blurb: "Two weeks of second semester exams.",
  },
  {
    id: "pau-tech-expo",
    kicker: "Week after exams",
    title: "PAU Tech Expo",
    date: "Mon 24 - Wed 26 May*",
    blurb: "A major hackathon, talks and product pitches. At most 3 days.",
  },
];

export const DEVPOST_HACKATHONS: ExternalHackathon[] = [
  {
    name: "AGENTRA 2K26",
    url: "https://agentra-2k26.devpost.com/",
    description:
      "Build autonomous AI agents that think, collaborate and act on real-world problems. Online and open to students worldwide.",
    status: "Open now",
    deadline: "Deadline 12 Feb 2027*",
    format: "Online",
  },
  {
    name: "DeveloperWeek 2027 Hackathon",
    url: "https://developerweek-2027-hackathon.devpost.com/",
    description:
      "A challenge-driven hackathon with AI, IoT and enterprise tracks, held online and in person in Santa Clara, California.",
    status: "Opens 25 Jan 2027*",
    deadline: "Deadline 11 Feb 2027*",
    format: "Online and in person",
  },
  {
    name: "GNEC Hackathon 2027 Winter",
    url: "https://gnec-hackathon-2027-winter.devpost.com/",
    description:
      "Build a project around the UN Sustainable Development Goals and compete for NGO internships and prizes. Online and open to students.",
    status: "Opens 26 Jan 2027*",
    deadline: "Deadline 26 Mar 2027*",
    format: "Online",
  },
];

export const ACTIVITY_WEEKS: ScheduleItem[] = [
  {
    id: "week-1",
    label: "Week 1",
    short: "Publicity and welcome event",
    date: "Mon 18 - Fri 22 Jan*",
    title: "Publicity, Advertising, and Welcome Event",
    kind: "kickoff",
    where: "Virtual welcome event",
    summary:
      "We publicise the new semester and brief members on the hackathons ahead. Then we host a virtual welcome event for new and returning members. The event doubles as a hackathon primer: how teams work, how to pick a hackathon and how to prepare for Week 2.",
    details: [
      {
        title: "What happens in Week 1",
        points: [
          "Publicity and advertising for the new semester.",
          "A briefing on the upcoming hackathons and what to expect.",
          "A virtual welcome event for new and returning members.",
          "A hackathon primer: how teams work, how to choose a hackathon and how to prepare.",
        ],
      },
      {
        title: "How to join",
        points: [
          "The welcome event is virtual. The link and time will be shared with members.",
          "Bring a laptop and a few problems you would like to solve.",
          "Come with people you would like to work with in Week 2.",
        ],
      },
    ],
    hackathons: DEVPOST_HACKATHONS,
  },
  {
    id: "week-2",
    label: "Week 2",
    short: "Global hackathon",
    date: "Mon 25 - Fri 29 Jan*",
    title: "Global Hackathon Participation",
    kind: "hackathon",
    where: "Online",
    summary:
      "We take part in an external global hackathon. Members form several club teams, for example TIC 1, TIC 2 and TIC 3, and work together on solutions to real-world problems.",
    details: [
      {
        title: "How it works",
        points: [
          "Pick a hackathon from the Week 1 list, or bring one you found on Devpost.",
          "Form teams of club members. Examples: TIC 1, TIC 2, TIC 3.",
          "Choose a real-world problem and build a working solution during the week.",
          "Submit on Devpost before the hackathon deadline and share your progress with the club.",
        ],
      },
    ],
  },
  {
    id: "week-3",
    label: "Week 3",
    short: "Cybersecurity briefing",
    date: "Mon 1 - Fri 5 Feb*",
    title: "Cybersecurity Briefing",
    kind: "talk",
    summary:
      "An overview of the cybersecurity space and the opportunities in it. We look at the current AI landscape and how AI is transforming security. The session is open to club members and to potential external sponsors and collaborators.",
    details: [
      {
        title: "Who it is for",
        points: [
          "Club members who want to understand the security field.",
          "Potential external sponsors and collaborators who want to work with TIC on security.",
        ],
      },
      {
        title: "What we cover",
        points: [
          "The cybersecurity space and where the opportunities are.",
          "The AI landscape and how AI is transforming security.",
          "How attackers and defenders both use AI.",
        ],
      },
    ],
  },
  {
    id: "week-4",
    label: "Week 4",
    short: "Cybersecurity hackathon",
    date: "Mon 8 - Fri 12 Feb*",
    title: "Cybersecurity Hackathon",
    kind: "hackathon",
    summary:
      "A practical, internal hackathon that builds on the Week 3 briefing. You work hands-on with vulnerable target systems: finding weak points, finding exploits and breaking down security problems.",
    details: [
      {
        title: "What you will do",
        points: [
          "Test vulnerable target systems in a controlled lab set up by TIC.",
          "Find weak points and exploits.",
          "Break each security problem down and explain how to fix it.",
          "Compare findings with other teams at the end of the week.",
        ],
      },
    ],
    note: "Only test systems provided for the event. Never test a system without permission.",
  },
  {
    id: "week-5",
    label: "Week 5",
    short: "Industry company visit",
    date: "Mon 15 - Fri 19 Feb*",
    title: "Industry Company Visit",
    kind: "visit",
    when: "Saturday 20 Feb 2027*",
    where: "On site at a major tech company",
    summary:
      "A field visit to a major tech company to see how real teams work and how technology products are built and run. We keep the company name hidden until the visit is officially confirmed.",
    details: [
      {
        title: "What to expect",
        points: [
          "A field visit to a major tech company.",
          "A look at how real teams and operations work day to day.",
          "Time to ask questions and meet the people doing the work.",
        ],
      },
    ],
    note: "Company name and visit date to be confirmed.*",
  },
  {
    id: "week-6",
    label: "Week 6",
    short: "Tech positioning webinar",
    date: "Mon 22 - Fri 26 Feb*",
    title: "Positioning Yourself in Tech Webinar",
    kind: "talk",
    where: "Online",
    summary:
      "A practical webinar on positioning yourself in the modern tech ecosystem. Learn how to use AI to accelerate your reach, open doors and secure opportunities.",
    details: [
      {
        title: "What you will learn",
        points: [
          "Where you fit in the modern tech ecosystem and how to position yourself.",
          "How to use AI to speed up your work and reach more people.",
          "How to open doors and secure opportunities.",
          "Practical steps to take after the webinar.",
        ],
      },
    ],
  },
  {
    id: "week-7",
    label: "Week 7",
    short: "Hardware deep dive",
    date: "Mon 1 - Fri 5 Mar*",
    title: "Hardware Deep Dive",
    kind: "workshop",
    summary:
      "A first-principles workshop on hardware fundamentals, built to be hands-on and exciting instead of dry theory. We are also exploring partner collaborations for this session.",
    details: [
      {
        title: "What to expect",
        points: [
          "Hardware fundamentals explained from first principles.",
          "Hands-on work instead of dry theory.",
          "A practical look at how hardware and software meet.",
          "Potential partner collaborations for the session.",
        ],
      },
    ],
  },
  {
    id: "week-8",
    label: "Week 8",
    short: "Zero-AI hackathon",
    date: "Mon 8 - Fri 12 Mar*",
    title: "Zero-AI Hackathon",
    kind: "hackathon",
    when: "Saturday 13 Mar 2027*, 7:00 AM - 7:00 PM",
    summary:
      "A twelve-hour hackathon where you build everything yourself, from scratch, with no AI tools allowed. The theme is to be confirmed, and prize money is awarded to the top builds.",
    details: [
      {
        title: "Rules",
        points: [
          "No AI tools of any kind are allowed.",
          "You build everything yourself from scratch.",
          "The theme is to be confirmed.*",
          "Prize money is awarded to the top builds.",
        ],
      },
    ],
    note: "Theme to be confirmed.*",
  },
  {
    id: "week-9",
    label: "Week 9",
    short: "AI company visit",
    date: "Mon 15 - Fri 19 Mar*",
    title: "AI Company Exposure Visit",
    kind: "visit",
    where: "Company to be confirmed*",
    summary:
      "An on-site visit to a company that is actively building AI products in Nigeria. See how AI products go from idea to real-world use. The company is to be confirmed.",
    details: [
      {
        title: "What to expect",
        points: [
          "An on-site visit to an AI company in Nigeria.",
          "How real AI products are developed, tested and shipped.",
          "Time to ask questions and meet the team.",
        ],
      },
    ],
    note: "Company and visit date to be confirmed.*",
  },
  {
    id: "week-10",
    label: "Week 10",
    short: "Virtual AMA with a CEO",
    date: "Mon 22 - Fri 26 Mar*",
    title: "Virtual AMA with a Top CEO",
    kind: "talk",
    where: "Online",
    summary:
      "A virtual Ask Me Anything with a top tech CEO, likely based in San Francisco. Members are briefed in advance so they can come with good questions.",
    details: [
      {
        title: "How to prepare",
        points: [
          "Members get a short briefing on the CEO and their company before the session.",
          "Prepare two or three questions in advance.",
          "The session is hosted online and is open to club members.",
        ],
      },
    ],
  },
  {
    id: "week-11",
    label: "Week 11",
    short: "Opportunities spree",
    date: "Mon 29 Mar - Fri 2 Apr*",
    title: "Opportunities Spree",
    kind: "career",
    summary:
      "We collect opportunities for every domain in one place: learning resources, internships and people to reach out to for mentorship or internships. The goal is to help every member spot opportunities and act on them.",
    details: [
      {
        title: "What you will get",
        points: [
          "Learning resources for your domain, from starter to advanced.",
          "Internship openings and programmes to apply for.",
          "People to reach out to for mentorship or internships.",
          "Tips on how to reach out and follow up.",
        ],
      },
    ],
  },
  {
    id: "week-12",
    label: "Week 12",
    short: "Party and games night",
    date: "Mon 5 - Fri 9 Apr*",
    title: "Party and Games Night",
    kind: "social",
    when: "Saturday 10 Apr 2027*",
    summary:
      "A party and games night to close the activity weeks: all sorts of games and a lot of fun with the club. Likely 4 to 5 hours on the Saturday of that week.",
    details: [
      {
        title: "What to expect",
        points: [
          "All sorts of games, from board games to party games.",
          "A relaxed night with club members after the activity weeks.",
          "Likely 4 to 5 hours on Saturday 10 Apr 2027*.",
        ],
      },
    ],
  },
];

export const EXAM_SEASON: ScheduleItem[] = [
  {
    id: "study-period",
    label: "Study period",
    short: "No TIC activities",
    date: "Mon 12 - Fri 30 Apr*",
    title: "Lectures continue, no TIC activities",
    kind: "academic",
    summary:
      "PAU lectures run until Fri 30 Apr*, which leaves three more weeks of classes after Week 12. TIC pauses activities in this period so members can focus on classes, projects and exam preparation.",
    note: "PAU lectures run through this period.*",
  },
  {
    id: "week-13",
    label: "Week 13",
    short: "Revision week",
    date: "Mon 3 - Fri 7 May*",
    title: "Lecture-free week: exam preparation",
    kind: "academic",
    summary: "PAU revision week is lecture-free. TIC holds no activities. Everyone prepares for exams.",
    note: "Official PAU revision week.*",
  },
  {
    id: "exams",
    label: "Weeks 14-15",
    short: "Exams",
    date: "Sat 8 - Fri 21 May*",
    title: "Second Semester Exams",
    kind: "academic",
    summary: "Two weeks of exams. No TIC activities. Good luck.",
    note: "Official PAU exam window.*",
  },
];

export const TECH_EXPO: ScheduleItem = {
  id: "pau-tech-expo",
  label: "Week after exams",
  short: "PAU Tech Expo",
  date: "Mon 24 - Wed 26 May*",
  title: "PAU Tech Expo",
  kind: "hackathon",
  where: "Venue to be announced*",
  summary:
    "A major hackathon one week after exams, with about 1,000 participants. Expect lots of events and talks, plus product pitches from attendees. The expo runs for a maximum of 3 days.",
  details: [
    {
      title: "What to expect",
      points: [
        "A major hackathon with about 1,000 participants.",
        "Lots of events and talks across the expo.",
        "Product pitches from attendees.",
        "At most 3 days.",
      ],
    },
  ],
  note: "All expo details are tentative.* PAU internships begin in the same week (Mon 24 May 2027*).",
};

export const SCHEDULE: ScheduleItem[] = [...ACTIVITY_WEEKS, ...EXAM_SEASON, TECH_EXPO];

export function partnerMailto(eventTitle?: string): string {
  const subject = eventTitle ? `Partner with TIC: ${eventTitle}` : "Partner with TIC";
  const body = [
    "Hello TIC team,",
    "",
    "I would like to partner with the Tech Innovation Club.",
    "",
    "Name:",
    "Organisation:",
    "Role:",
    "Email:",
    "Phone (optional):",
    `Event/initiative:${eventTitle ? ` ${eventTitle}` : ""}`,
    "How we would like to partner:",
    "Preferred date/time:",
    "",
    "Thank you.",
  ].join("\n");
  return `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
