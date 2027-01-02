export const projects = [
  {
    slug: "wano256",
    demo: "wano256-web.onrender.com",
    name: "WANO256",
    areas: ["Travel technology", "Web", "Telecom", "Full-stack engineering"],
    stack: "React · TypeScript · Django · PostgreSQL",
    status: "Public tourism pilot",
    summary:
      "A digital guide to Uganda’s heritage, with multilingual stories and a QR-linked passport.",
    role: "I redesigned destination discovery in LocalLink and worked on the attraction and guide listings in WANO256. I added consent and review checks for community listings.",
    design:
      "WANO256 links destination pages to QR codes. Opening a story and collecting a passport card are separate actions. The related LocalLink prototype lets a visitor save a story on their device while keeping contact links and feedback online.",
    quality:
      "I checked discovery, the Kasubi Tombs QR panel, Luganda story selection and the empty passport on the live site. Collecting a card requires an in-person scan. I also added frontend and Django CI checks to LocalLink.",
  },
  {
    slug: "sauti-yo",
    name: "Sauti Yo",
    image: "sauti",
    size: [586, 800],
    alt: "Sauti Yo’s opening prompt inviting a visitor to describe what happened",
    commit: "c1b2cd12dba9eca0108791775d45dd89ec5d9539",
    areas: ["AI", "Backend", "Telecom", "Full-stack engineering"],
    stack: "Django · PostgreSQL · FAISS · React",
    summary:
      "A legal guide that connects everyday questions to relevant passages in Ugandan legislation.",
    repo: "Grace256c/Sauti-Yo",
    status: "Integration testing",
    role: "I built the legal PDF ingestion pipeline, semantic search and retrieval-augmented generation (RAG). I also worked on the React guidance flow and Django deployment.",
    design:
      "A person describing a workplace dispute may never use the language of the Employment Act. FAISS matches their question to related passages. The application can include adjacent pages when a section runs across a page break. I limited that expansion to keep unrelated text out of the answer.",
    quality:
      "I wrote regression tests for retrieval with and without neighbouring pages. The team tested USSD end to end in the Africa’s Talking sandbox. Multi-step voice navigation is still under test.",
  },
  {
    slug: "mwalimu",
    name: "Mwalimu",
    areas: ["Education", "AI", "Web"],
    stack: "Next.js · TypeScript · Prisma · SQLite",
    status: "Education prototype",
    summary:
      "An exam revision app that lets learners find past papers and save selected material for offline study.",
    role: "I registered the service worker, built the offline shell and added controls to save approved revision text. The earlier interface in this recording uses the name Musomesa.",
    design:
      "A revision page can contain both public text and protected papers. I limited saved content to approved text, kept authenticated pages out of the cache and added an explanation when material is missing.",
    quality:
      "I documented the cache boundaries and offline checks. The film follows a fictional learner from P7 mathematics to a seeded sample paper and study notes. It does not demonstrate live AI or an official exam.",
  },
  {
    slug: "netsage",
    name: "NetSage",
    image: "Netsage",
    size: [1338, 554],
    alt: "NetSage landing page for network monitoring and incident response",
    commit: "32c2a4d61b49c61a7110086618a4dfd2a908bde6",
    areas: [
      "Network infrastructure",
      "Backend",
      "Telecom",
      "Full-stack engineering",
    ],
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
    slug: "telecom-operations",
    name: "Telecom Operations Assistant",
    areas: ["AI", "Telecom", "Network infrastructure"],
    stack: "Python · LangChain · ChromaDB · Streamlit · OpenRouter",
    summary:
      "An AI assistant that searches operating procedures and uses simulated network tools to help assess outages and decide when to escalate.",
    status: "AI engineering coursework",
    role: "I built the retrieval pipeline, connected the assistant to simulated network queries and added safeguards to the prompts. I logged tool calls and tracked token use.",
    design:
      "A policy can explain when to escalate an outage, but it can’t say which services are down. The assistant searches indexed documents for procedures and uses simulated SNMP queries for network conditions. Separate tools estimate impact and determine escalation.",
    quality:
      "I evaluated document retrieval on 12 cases, checking whether a relevant passage appeared among the top results and how highly it ranked. Separate tests cover text splitting, embeddings, query translation, outage impact and escalation. The simulation does not establish performance on a live network.",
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
    status: "Health technology prototype",
    role: "My contribution focused on the backend architecture and the records that drive reminders.",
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
    areas: ["Backend", "Telecom", "Full-stack engineering"],
    stack: "FastAPI · USSD · SMS",
    summary:
      "Athlete profiles and scout discovery for African sports communities, with mobile channels alongside the web app.",
    repo: "Grace256c/Play_Connect",
    demo: "playconnect-africa.lovable.app",
    status: "Sports technology prototype",
    role: "I added athlete, team and follow models, built API routes and connected the dashboard, athlete profile and scout search to the backend.",
    design:
      "A scout and an athlete need different views of the same profile. Connecting both screens to the API replaced separate sample records. I also added USSD and SMS services and a voice webhook.",
    quality:
      "I confirmed that the voice webhook was reachable through a development tunnel. That check covers connectivity only. End-to-end calling remains unverified.",
  },
  {
    slug: "nyondo",
    name: "Nyondo Hardware Management System",
    image: "Nyondo",
    size: [1352, 584],
    alt: "Nyondo Hardware staff sign-in form",
    areas: ["Business software", "Backend", "Full-stack engineering"],
    stack: "Django · SQLite",
    demo: "nyondo-hardware-management-system.onrender.com",
    status: "Sign-in required",
    summary:
      "Stock, credit sales and customer deposits in one management system for a hardware shop.",
    role: "I implemented role-based access, identity number validation and dashboard updates, then configured static assets for deployment.",
    design:
      "Customers can deposit money before collecting goods. The system records deposits and pickups separately so staff can follow a balance across visits. Stock receipts also connect products to supplier credit.",
    quality:
      "I checked the dashboard, stock quantities, product details and supplier list in a separate local database with fictional records. The public deployment requires staff sign-in.",
  },
  {
    slug: "videx",
    name: "Videx",
    image: "videx",
    size: [406, 424],
    alt: "Videx landing screen with a Join button",
    areas: ["Full-stack engineering", "Backend", "Web"],
    stack: "Django · Tailwind CSS",
    status: "Assessment",
    summary:
      "A Django video library with thumbnail browsing, uploads and browser playback.",
    role: "I developed the Django backend and the interface for browsing, uploading and playing videos.",
    design:
      "The upload form collects a clip, thumbnail, title, description and quality label. Django stores the video and its metadata. Opening a detail page increments its view count and loads the file in the browser’s native player.",
    quality:
      "I verified the listing, upload form and playback using sample clips in a fresh database. The selected quality describes the uploaded file. The player does not transcode or switch streams.",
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
      "The public demo shows the website. SMS delivery has not been verified.",
  },
  {
    slug: "sauti-yo-business",
    name: "Sauti Yo Business",
    areas: ["Business software", "AI", "Backend"],
    stack: "Django REST Framework · React · TypeScript",
    status: "Compliance prototype",
    summary:
      "A legal information service for small businesses navigating compliance questions in Uganda.",
    role: "I collected legal sources, investigated PDF extraction errors and documented where each source came from so reviewers could check it.",
    design:
      "A readable document can still be the wrong authority for a question. The ingestion workflow keeps a record of the source and separates candidate material from reviewed material.",
    quality:
      "I checked ingestion in isolation and documented gaps for qualified review. Publication of the legal guidance requires that review.",
  },
  {
    slug: "nextchapter",
    name: "NextChapter",
    areas: ["Education", "Telecom", "Backend"],
    stack: "Django · PostgreSQL · USSD · SMS",
    status: "Team prototype",
    summary:
      "A learning service for students who leave school and want a route back into education.",
    role: "My changes covered sign-in, session recovery and restoring lessons after interrupted requests.",
    design:
      "When a learner switches accounts, an older request may finish late. I guarded against stale sign-in responses and hid private views while logout was pending.",
    quality:
      "I added identity response checks and separated temporary service failures from an expired session. Field adoption has not been measured.",
  },
  {
    slug: "tuviora",
    name: "Tuviora",
    areas: ["Business software", "AI", "Web", "Full-stack engineering"],
    stack: "React · Django · QR codes",
    status: "Event management prototype",
    summary:
      "Tools for organisers to plan events, check in participants and review feedback.",
    role: "I updated the views for past events so organisers could see the source of the feedback analysis.",
    design:
      "The event summary needs to show what participants said and how the analysis was produced. I separated analysis provenance from event details and made existing summaries easier to find.",
    quality:
      "I corrected the handling of previously generated summaries. No production attendance figures are claimed.",
  },
  {
    slug: "essuubi",
    name: "Essuubi Music Foundation",
    areas: ["Web"],
    stack: "React · Vite",
    status: "Website project",
    repo: "Grace256c/essuubi-music-foundation",
    summary:
      "A public website introducing a music foundation and its programmes.",
    role: "I built the first version of the React website and updated its page title and browser icon.",
    design:
      "I used a static frontend to present foundation information without requiring a visitor account.",
    quality:
      "The source is public. The current deployment could not be verified.",
  },
  {
    slug: "bulimi",
    name: "Bulimi Fund",
    areas: ["Web"],
    stack: "HTML · CSS",
    status: "Team website contribution",
    repo: "John-garang/bulimi-fund",
    summary:
      "A site explaining a cocoa farming support programme for smallholders.",
    role: "I contributed to the About page, the leadership layout and the way homepage images adapt to smaller screens.",
    design:
      "Profiles have different amounts of text. I adjusted their layout so the headings and individual entries remain easy to scan.",
    quality:
      "The source history records changes to the page layout and responsive image crops. My contribution was limited to the website.",
  },
  {
    slug: "cleanconnect",
    name: "CleanConnect Uganda",
    areas: ["Documentation"],
    stack: "React · Django",
    status: "Technical documentation",
    summary:
      "Documentation for a marketplace connecting customers with cleaning service providers.",
    role: "I wrote the project README for the collaborative marketplace.",
    design:
      "The guide separates frontend and backend setup so contributors can locate the relevant part of the application.",
    quality:
      "The documented contribution is the setup guide. Application testing and implementation belong to the wider project team.",
  },
];
export const featured = projects.slice(0, 3);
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
export const url = (p) => "/work/" + p.slug + "/";
