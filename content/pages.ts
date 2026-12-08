export type ContentStatus = "Verified" | "Community submitted" | "Under research" | "Proposed";

export type ContentPage = {
  slug: string;
  navTitle: string;
  title: string;
  description: string;
  eyebrow: string;
  status: ContentStatus;
  lead: string;
  sections: { heading: string; body: string }[];
  keywords: string[];
};

export const pages: ContentPage[] = [
  {
    slug: "about",
    navTitle: "About Mamozai",
    title: "About Mamozai | Identity, Heritage and Community",
    description: "Learn about the purpose of the Mamozai digital identity platform and its plans for preserving heritage and connecting the worldwide community.",
    eyebrow: "The platform",
    status: "Proposed",
    lead: "A shared digital place to document Mamozai identity, preserve community knowledge and connect people across generations and borders.",
    sections: [
      { heading: "Why this platform exists", body: "Mamozai is being developed as a community-oriented record for heritage, geography, learning and diaspora connection. Its purpose is to make carefully sourced information easier to discover and contribute to." },
      { heading: "A record shaped by people", body: "Historical accounts, photographs, interviews and place records belong to the people who hold and share them. Contributions should include context, consent and source notes before publication." },
      { heading: "A long-term direction", body: "The founder's aspiration is for Mamozai to grow toward technology, education and innovation. This is a future vision, not a claim about current infrastructure or achievements." },
    ],
    keywords: ["Mamozai", "Mamozai heritage", "Mamozai community", "digital heritage", "community archive"],
  },
  {
    slug: "region",
    navTitle: "Kham Mamozai",
    title: "Kham Mamozai | Geography and Regional Profile",
    description: "Explore the planned regional profile for Kham Mamozai, with a focus on sourced place records and clearly identified community-proposed geography.",
    eyebrow: "Homeland and geography",
    status: "Under research",
    lead: "A regional profile should help readers understand place through records that can be checked, cited and updated by the community.",
    sections: [
      { heading: "A sourced regional record", body: "This profile is prepared for reviewed descriptions of the region, settlements, access routes and landmarks. Each entry should state its source and its verification status." },
      { heading: "Boundary status", body: "A community-drawn boundary, when provided, is a proposed community reference. It is not an officially recognized administrative boundary unless supported by an authoritative public record." },
      { heading: "Geographic records", body: "No verified boundary file, village coordinates, road inventory or regional statistics were supplied for this release. These records can be added after review." },
    ],
    keywords: ["Kham Mamozai", "Mamozai geography", "Mamozai region", "Mamozai settlements", "regional profile"],
  },
  {
    slug: "history",
    navTitle: "History and Heritage",
    title: "Mamozai History and Heritage | Community Record",
    description: "Explore a source-led framework for documenting Mamozai history, heritage records, oral accounts and historical documents.",
    eyebrow: "Memory and record",
    status: "Under research",
    lead: "History deserves careful recording. Each date, name and account should be accompanied by context and a source that future readers can examine.",
    sections: [
      { heading: "Oral histories", body: "Interviews can preserve family and community memory when the speaker has given informed consent and the recording has a clear date, language and context." },
      { heading: "Documents and sources", body: "Historical documents should be described with their title, holder or archive, date where known, and any limitations on reuse. A scan alone is not a complete citation." },
      { heading: "Editorial review", body: "Conflicting accounts should remain attributed to their sources. The archive can show what is documented, what is community submitted and what remains under research." },
    ],
    keywords: ["Mamozai history", "Mamozai heritage", "oral history", "historical documents", "community archive"],
  },
  {
    slug: "culture",
    navTitle: "Culture and Traditions",
    title: "Mamozai Culture and Traditions | Living Heritage",
    description: "A respectful space for documenting Mamozai cultural knowledge, language, traditions and community practice with attribution and consent.",
    eyebrow: "Living heritage",
    status: "Under research",
    lead: "Culture is carried in language, relationships, creative work and everyday practice. Community voices should lead its documentation.",
    sections: [
      { heading: "Document with context", body: "Cultural records should explain who shared the material, the setting in which it belongs and any limits on public use. Contributors should be named only with permission." },
      { heading: "Language and names", body: "Historical names and culturally significant terminology should be reviewed by knowledgeable speakers. No automatic translation is applied to those terms." },
      { heading: "A living collection", body: "This page is a framework for future community contributions. No traditions or customs are presented here as universal or as a substitute for the community's own accounts." },
    ],
    keywords: ["Mamozai culture", "Mamozai traditions", "Pashto heritage", "community traditions", "living heritage"],
  },
  {
    slug: "worldwide",
    navTitle: "Mamozai Worldwide",
    title: "Mamozai Worldwide | Community Across Borders",
    description: "Connect with the Mamozai worldwide community through a platform for participation, regional representation, events and collaboration.",
    eyebrow: "Across borders",
    status: "Proposed",
    lead: "A worldwide network begins with people choosing how they want to participate and what knowledge or skills they are willing to share.",
    sections: [
      { heading: "Participation", body: "People can express interest in volunteering, youth activities, professional exchange, research or community events. A future service can route those requests to authorized coordinators." },
      { heading: "Regional representation", body: "People may identify a country or region when sharing an interest. This site does not claim offices, chapters or member totals." },
      { heading: "Collaboration", body: "Education, documentation and community development projects can be proposed with a clear purpose, responsible contact and transparent status." },
    ],
    keywords: ["Mamozai worldwide", "Mamozai diaspora", "Mamozai community", "community network", "worldwide community"],
  },
  {
    slug: "education",
    navTitle: "Education and Youth",
    title: "Mamozai Education and Youth Opportunities",
    description: "A future-facing hub for education, youth development, mentorship and learning opportunities for the Mamozai community.",
    eyebrow: "Learning and opportunity",
    status: "Proposed",
    lead: "Learning opportunities become more useful when young people can find relevant information, trusted mentors and a clear way to take part.",
    sections: [
      { heading: "Youth development", body: "Future programs may support learning, digital skills, career guidance and peer connection. Program descriptions should name an organizer and explain eligibility and dates." },
      { heading: "Mentorship and professional exchange", body: "A future network can connect learners with volunteers who choose to share their experience. No mentors or programs are represented as currently enrolled." },
      { heading: "Opportunity listings", body: "Scholarships, events and training can be listed when the source, deadline and provider are confirmed. Out-of-date opportunities should be removed or clearly marked closed." },
    ],
    keywords: ["Mamozai education", "Mamozai youth", "youth development", "education opportunities", "mentorship"],
  },
  {
    slug: "development",
    navTitle: "Community Development",
    title: "Mamozai Community Development Priorities",
    description: "A transparent space for documenting community development priorities, proposals, collaboration and progress with verifiable sources.",
    eyebrow: "Shared priorities",
    status: "Proposed",
    lead: "Community development starts with clear priorities, open discussion and a public record that separates a proposal from completed work.",
    sections: [
      { heading: "Ideas and proposals", body: "Proposals should identify the need they address, who is involved, their intended beneficiaries and the next decision required." },
      { heading: "Responsible progress updates", body: "A project update should name its source and distinguish plans, work in progress and completed outcomes. No development achievements are claimed in this release." },
      { heading: "Long-term aspiration", body: "The founder's vision includes a more technology-, education- and innovation-oriented region over time. This is an aspiration rather than an existing outcome." },
    ],
    keywords: ["Mamozai development", "community development", "regional priorities", "education development", "community projects"],
  },
  {
    slug: "research",
    navTitle: "Research and Documentation",
    title: "Mamozai Research and Documentation",
    description: "Review the platform's approach to documenting Mamozai through source notes, community contributions and transparent verification labels.",
    eyebrow: "Methods and sources",
    status: "Under research",
    lead: "Useful documentation lets readers trace a claim to its source and understand whether it is verified, community submitted, proposed or still being researched.",
    sections: [
      { heading: "Source notes", body: "Each record should include a source, date of submission, contributor context where permission allows, and editorial notes about what has been checked." },
      { heading: "Status labels", body: "Verified means an editor has checked the cited source. Community submitted identifies a contribution that has not been independently verified. Under research marks an open record. Proposed identifies an idea or boundary reference." },
      { heading: "Consent and handling", body: "Personal interviews, identifiable photographs and private information require informed consent before publication. Restricted material should not enter public pages." },
    ],
    keywords: ["Mamozai research", "Mamozai documentation", "source verification", "community archive", "research methods"],
  },
  {
    slug: "news",
    navTitle: "News and Updates",
    title: "Mamozai News and Community Update Standards",
    description: "Find verified announcements and community updates from Mamozai. Updates are published only when an identified source and review status are available.",
    eyebrow: "Community notices",
    status: "Under research",
    lead: "This page is reserved for dated announcements with a clear publisher, source and status. No current news items were supplied for this release.",
    sections: [
      { heading: "Editorial standard", body: "Each update should state who issued it, when it was published and whether it is an announcement, event notice or report. Corrections should remain traceable." },
      { heading: "Community submissions", body: "A future submission workflow can accept proposed updates for review. A submission should not appear as an official announcement until an editor approves it." },
    ],
    keywords: ["Mamozai news", "Mamozai updates", "community announcements", "Mamozai events", "verified notices"],
  },
  {
    slug: "gallery",
    navTitle: "Photo and Video Gallery",
    title: "Mamozai Photo and Video Gallery | Heritage Archive",
    description: "A planned photo and video collection for Mamozai, with captions, contributor credits, source notes, consent and review status.",
    eyebrow: "Visual archive",
    status: "Under research",
    lead: "Photographs and recordings can preserve details that written records miss. Their captions, ownership and consent matter as much as the image itself.",
    sections: [
      { heading: "A reviewed collection", body: "Each item should include a caption, approximate date when known, contributor credit or anonymity preference, source notes and a publication status." },
      { heading: "Consent first", body: "Identifiable people should not be published without permission. Private records and restricted community materials should remain outside the public gallery." },
      { heading: "Collection status", body: "No photographs or videos were supplied for this release. The gallery structure is ready for an editor-reviewed collection." },
    ],
    keywords: ["Mamozai photos", "Mamozai video", "Mamozai gallery", "heritage photographs", "visual archive"],
  },
  {
    slug: "join",
    navTitle: "Join Mamozai Worldwide",
    title: "Join Mamozai Worldwide | Volunteer and Participate",
    description: "Learn how to express interest in volunteering, youth programs, professional exchange and community documentation with Mamozai Worldwide.",
    eyebrow: "Take part",
    status: "Proposed",
    lead: "Share the kind of contribution you would like to make. This first release prepares a message on your device; it does not send or store personal information.",
    sections: [
      { heading: "Ways to participate", body: "You can express interest in documentation, translation review, youth learning, professional exchange, event support or community research." },
      { heading: "What happens next", body: "A secure registration and review process is not connected yet. Do not include sensitive personal details in a message until an official contact channel is provided." },
    ],
    keywords: ["join Mamozai", "Mamozai volunteer", "Mamozai community", "community participation", "Mamozai worldwide"],
  },
  {
    slug: "contact",
    navTitle: "Contact",
    title: "Contact Mamozai | Questions and Collaboration",
    description: "Contact the Mamozai platform about community participation, research, corrections or collaboration. The official contact address is being configured.",
    eyebrow: "Reach the platform",
    status: "Proposed",
    lead: "For questions, corrections and collaboration ideas, use the contact route once an official destination has been configured by the platform owner.",
    sections: [
      { heading: "Corrections and sources", body: "A correction request is most helpful when it identifies the page, the statement in question and a source that an editor can review." },
      { heading: "Contact channel", body: "No verified public email address or submission service was provided for this release. The form below is not connected to a receiving inbox." },
    ],
    keywords: ["contact Mamozai", "Mamozai collaboration", "Mamozai research contact", "community inquiry", "Mamozai platform"],
  },
];

export const findPage = (slug: string) => pages.find((page) => page.slug === slug);
