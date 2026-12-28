// Organizer pages establish the events. Placements refer to the teams.
export const placements = [
  "Winner · First Place",
  "First Runner-up · Second Place",
  "Second Runner-up · Third Place",
];

export const talking = "Africa’s Talking";
export const teamAwards = [
  {
    slug: "wano256",
    event: "The Future of Hospitality and Tourism Hackathon",
    date: "28 November 2026",
    place: 1,
    field: "Travel technology and digital heritage",
    source: "https://community.africastalking.com/events/details/africas-talking-africas-talking-open-community-east-africa-presents-the-future-of-hospitality-and-tourism-hackathon-kampala-uganda/cohost-africas-talking-open-community-east-africa/",
  },
  {
    slug: "mwalimu",
    event: "Women in Tech · Education Technology Hackathon",
    date: "21 November 2026",
    place: 3,
    field: "Education technology and applied AI",
    source: "https://community.africastalking.com/events/details/africas-talking-africas-talking-women-in-tech-community-presents-africas-talking-wit-kampala-november-hackathon-edtech/",
  },
  {
    slug: "sauti-yo",
    event: "Women in Tech · Legal & Policy Advocacy Hackathon",
    date: "29 August 2026",
    place: 2,
    field: "Legal technology and applied AI",
    source: "https://community.africastalking.com/events/details/africas-talking-africas-talking-women-in-tech-community-presents-africas-talking-women-in-tech-hackathon-legal-amp-policy-advocacy-kampala/",
  },
  {
    slug: "playconnect",
    event: "Women in Tech · Sports, Music & Entertainment Hackathon",
    date: "25 July 2026",
    place: 2,
    field: "Sports technology and digital accessibility",
    source: "https://community.africastalking.com/events/details/africas-talking-africas-talking-women-in-tech-community-presents-africas-talking-women-in-tech-hackathon-sports-music-and-entertainment-kampala/",
  },
  {
    slug: "amanicare",
    event: "Women in Tech · 2G Meets AI Solutions Hackathon",
    date: "27 June 2026",
    place: 1,
    field: "Health technology, applied AI and accessible telecommunications",
    source: "https://community.africastalking.com/events/details/africas-talking-africas-talking-women-in-tech-community-presents-africas-talking-women-in-tech-hackathon-2g-meets-ai-solutions-kampala/",
  },
];

// KaCyber identifies the winners by cohort. Team 1 was a separate entry.
export const mobilityAward = {
  organizer: "Code Queen × KaCyber Technologies",
  name: "Transafe Move Ug",
  event: "Cohort 14 · SafeMove Challenge",
  place: 1,
  field: "Multimodal public transport safety and smart mobility",
  source: "https://kacyber.com/events/code-queens",
};

export function awardFor(slug) {
  const award = teamAwards.find((item) => item.slug === slug);
  if (!award) return undefined;
  return `${talking} · ${award.event} · ${placements[award.place - 1]}`;
}
