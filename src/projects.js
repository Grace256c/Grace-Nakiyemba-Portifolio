export const projects = [
  {
    slug: "sauti-yo",
    name: "Sauti Yo",
    image: "sauti",
    size: [586, 800],
    alt: "Sauti Yo’s opening prompt inviting a visitor to describe what happened",
    commit: "c1b2cd12dba9eca0108791775d45dd89ec5d9539",
    areas: ["AI", "Backend", "Telecom"],
    stack: "Django · PostgreSQL · FAISS · React",
    summary:
      "Legal guidance in Uganda, from a question on a basic phone to an answer grounded in legislation.",
    repo: "Grace256c/Sauti-Yo",
    status: "Integration testing",
    role: "I built the legal PDF ingestion pipeline, semantic search and retrieval-augmented generation (RAG). I also worked on the React guidance flow and Django deployment.",
    design:
      "A person describing a workplace dispute may never use the language of the Employment Act. FAISS matches their question to related passages. The application can include adjacent pages when a section runs across a page break. I limited that expansion to keep unrelated text out of the answer.",
    quality:
      "I wrote regression tests for retrieval with and without neighbouring pages. The team tested USSD end to end in the Africa’s Talking sandbox. Multi-step voice navigation is still under test.",
  },
  {
    slug: "netsage",
    name: "NetSage",
    image: "Netsage",
    size: [1338, 554],
    alt: "NetSage landing page for network monitoring and incident response",
    commit: "32c2a4d61b49c61a7110086618a4dfd2a908bde6",
    areas: ["Backend", "Telecom"],
    stack: "Django REST Framework · React · PostgreSQL",
    summary:
      "A network operations platform that turns telemetry into incidents and keeps affected customers informed by SMS.",
    repo: "netsage-team/netsage",
    status: "Team project",
    role: "I implemented incident APIs, connected the network simulator and added risk and impact views. I also packaged the simulator for deployment.",
    design:
      "An alert tells an operator something changed. Deciding whom to notify requires a link between network events and customer impact. NetSage connects those records in the backend so the operations dashboard and SMS workflow share the same incident.",
    quality:
      "Simulated events exercise the incident flow without a live outage. Automated tests cover incident timelines, delivery callbacks and incoming messages. The project documents inbound and outbound SMS tests and restricts test deliveries to approved numbers.",
  },
  {
    slug: "amanicare",
    name: "AmaniCare",
    image: "AmaniCare",
    size: [1197, 552],
    alt: "AmaniCare mobile health guidance landing page",
    areas: ["AI", "Telecom"],
    stack: "FastAPI · SQLAlchemy · DeepSeek · USSD",
    summary:
      "A women’s health prototype for asking questions through a feature phone without a mobile data plan.",
    demo: "amanicare-every-woman.lovable.app",
    status: "First place · Hackathon prototype",
    role: "I worked on the backend architecture and the data used for reminders.",
    design:
      "A short USSD session has to accommodate registration as well as questions. An Africa’s Talking webhook receives menu responses. FastAPI routes delegate to services that use profile context and a separate data access layer.",
    quality:
      "The prototype uses Pydantic to validate inputs. SMS scheduling is simulated. The project demonstrates the interaction flow and has no documented clinical validation.",
  },
  {
    slug: "playconnect",
    name: "PlayConnect",
    image: "playconnect",
    size: [1288, 546],
    alt: "PlayConnect Africa sports discovery homepage",
    commit: "0cfc358825b8d9d23b95e7d8d00eb29a551c92ce",
    areas: ["Backend", "Telecom"],
    stack: "FastAPI · USSD · SMS",
    summary:
      "Athlete profiles and scout discovery for African sports communities, with mobile channels alongside the web app.",
    repo: "Grace256c/Play_Connect",
    demo: "playconnect-africa.lovable.app",
    status: "Prototype",
    role: "I added athlete, team and follow models, built API routes and connected the dashboard, athlete profile and scout search to the backend.",
    design:
      "A scout and an athlete need different views of the same profile. Connecting both screens to the API replaced separate sample records. I also added USSD and SMS services and a voice webhook.",
    quality:
      "I confirmed that the voice webhook was reachable through a development tunnel. That check covers connectivity only. End-to-end calling remains unverified.",
  },
  {
    slug: "nyondo",
    name: "Nyondo Hardware",
    image: "Nyondo",
    size: [1352, 584],
    alt: "Nyondo Hardware staff sign-in form",
    areas: ["Backend"],
    stack: "Django · SQLite",
    demo: "nyondo-hardware-management-system.onrender.com",
    status: "Sign-in required",
    summary:
      "Stock, credit sales and customer deposits in one management system for a hardware shop.",
    role: "I implemented role-based access, identity number validation and dashboard updates, then configured static assets for deployment.",
    design:
      "Customers can deposit money before collecting goods. The system records deposits and pickups separately so staff can follow a balance across visits. Stock receipts also connect products to supplier credit.",
    quality:
      "The project test plan calls for checking receipt generation and balances after reversals and cancellations. The deployed sign-in screen is public. Operational records require access.",
  },
  {
    slug: "videx",
    name: "Videx",
    image: "videx",
    size: [406, 424],
    alt: "Videx landing screen with a Join button",
    areas: ["Backend", "Web"],
    stack: "Django · Tailwind CSS",
    repo: "Grace256c/CSE-26-03-ST-ASSESSMENT",
    status: "Assessment",
    summary:
      "A video platform for uploading clips and choosing playback quality.",
    role: "I built the Django backend and the web interface for this assessment.",
    design:
      "The upload flow validates submissions before playback. Thumbnails let viewers browse clips before starting a stream, and the player offers a choice of quality.",
    quality:
      "Upload validation is part of the implementation. Playback across bandwidth limits remains a test target.",
  },
  {
    slug: "farm2plate",
    name: "Farm2Plate Connect",
    image: "Farm2Plate",
    size: [569, 420],
    alt: "Farm2Plate introduction with the maize logo",
    areas: ["Web"],
    stack: "HTML · CSS",
    repo: "Grace256c/Farm2Plate",
    status: "Concept",
    summary:
      "A food security concept connecting Ugandan farmers, households and community organisations.",
    role: "I built participation pages and refined the buttons that guide visitors through the site.",
    design:
      "The website introduces ways to get involved before asking visitors to participate. The broader concept includes SMS access for people using basic phones.",
    quality:
      "The public work demonstrates the web pages. SMS delivery has not been verified.",
  },
];
export function filterProjects(query, area) {
  return projects.filter(
    (p) =>
      (!area || p.areas.includes(area)) &&
      [p.name, p.stack, p.summary, ...p.areas]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
}
