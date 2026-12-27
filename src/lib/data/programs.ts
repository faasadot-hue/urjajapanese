export type ProgramData = {
  slug: string;
  title: string;
  metaDescription: string;
  hubData: {
    title: string;
    description: string;
    for: string;
  };
  hero: {
    h1: string;
    subline: string;
    quickInfo?: string;
  };
  whatIsCovered: {
    sectionTitle: string;
    items: {
      heading: string;
      description: string;
    }[];
  };
  extraSection?: {
    sectionTitle: string;
    items: string[];
  };
  whoIsItFor: {
    sectionTitle: string;
    items: string[] | { heading: string; description: string }[];
  };
};

export const programs: Record<string, ProgramData> = {
  "jlpt-coaching": {
    slug: "jlpt-coaching",
    title: "JLPT Coaching N5 to N1 | Japanese Language Preparation India | URJA",
    metaDescription: "Structured JLPT preparation from N5 to N1 with grammar, vocabulary, kanji, mock tests, and guided support. Online and offline batches.",
    hubData: {
      title: "JLPT Coaching (N5–N1)",
      description: "Grammar · Vocabulary · Kanji · Mock tests",
      for: "Students and Professionals"
    },
    hero: {
      h1: "JLPT preparation — N5 to N1",
      subline: "Structured preparation across all five levels — material, practice, and assessment at every stage.",
      quickInfo: "Levels: N5 N4 N3 N2 N1 · Online and offline"
    },
    whatIsCovered: {
      sectionTitle: "What is Covered",
      items: [
        { heading: "Grammar", description: "Level-matched grammar with structured progression" },
        { heading: "Vocabulary", description: "Level-wise vocabulary with practice and recall" },
        { heading: "Kanji", description: "Integrated into every lesson — not a separate module" },
        { heading: "Listening", description: "Audio practice for every chapter" },
        { heading: "Reading", description: "Passage-based comprehension at increasing difficulty" },
        { heading: "Chapter Tests", description: "Assessment after every unit — not just at the end" },
        { heading: "Mock Tests", description: "Full JLPT-format exams with performance review" },
        { heading: "Guided Gupport", description: "Feedback and direction throughout the program" }
      ]
    },
    extraSection: {
      sectionTitle: "Learning System",
      items: [
        "Original audio-visual material developed in-house",
        "Question bank — thousands of graded practice questions",
        "Chapter-wise assessment after every unit",
        "Mock tests matching actual JLPT format and timing"
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who It Is For",
      items: [
        "Students preparing for JLPT at any level",
        "Professionals targeting N3 or above for Japan-connected roles",
        "Anyone who needs structured preparation — not self-study alone"
      ]
    }
  },
  "corporate-training": {
    slug: "corporate-training",
    title: "Corporate Japanese Language Training for Companies & Colleges | URJA",
    metaDescription: "Custom Japanese language and culture training for companies and institutions. Workshops, faculty programs, certification, and career sessions.",
    hubData: {
      title: "Corporate Training",
      description: "Workshops · Certification · Faculty programs",
      for: "Companies"
    },
    hero: {
      h1: "Custom programs for organisations",
      subline: "Built around your team's context, goals, and timeline — not a standard course fitted onto a corporate environment.",
      quickInfo: "Format: Custom durations · On-site, online, or hybrid"
    },
    whatIsCovered: {
      sectionTitle: "What We Offer",
      items: [
        { heading: "Japanese Learning Programs", description: "Japanese language and communication training matched to the team's work context and industry" },
        { heading: "JLPT / NAT Certifications", description: "Structured prep and practice tests for JLPT and NAT certifications" },
        { heading: "Faculty Development Programs", description: "Japanese language training and methodology for college faculty" },
        { heading: "Workshops and Seminars", description: "Single or multi-session — for inductions, events, or awareness programs" },
        { heading: "Certification Programs", description: "Structured programs with formal completion certificates" }

      ]
    },
    extraSection: {
      sectionTitle: "How It Works",
      items: [
        "Short consultation — we understand your context, goals, and timeline",
        "Program proposal — content, duration, format, and delivery mode",
        "Delivery — on-site, online, or hybrid as needed"
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who We Work With",
      items: [
        { heading: "Companies", description: "IT, manufacturing, automotive, and services with Japanese teams or clients" },
        { heading: "Colleges and universities", description: "Japanese language departments and Japan career initiatives" },
        { heading: "Industry associations", description: "Japan–India business and sector bodies" }
      ]
    }
  },
  "institutional-partnerships": {
    slug: "institutional-partnerships",
    title: "Institutional Partnerships & College Japanese Programs | URJA",
    metaDescription: "Japanese language credit courses, JLPT preparation, student training, faculty development, and club activities for universities, colleges, and institutes.",
    hubData: {
      title: "Institutional Partnerships",
      description: "Student Training · Credit Courses · JLPT Courses",
      for: "Universities, Colleges and Institutes"
    },
    hero: {
      h1: "Institutional partnerships for universities & colleges",
      subline: "Structured Japanese language programs, credit courses, club activities, and career readiness initiatives tailored for campuses.",
      quickInfo: "For Universities, Colleges and Institutes · On-campus, online, or hybrid"
    },
    whatIsCovered: {
      sectionTitle: "What We Offer",
      items: [
        { heading: "Student Training", description: "Structured Japanese language programs built for college students across levels" },
        { heading: "Credit Courses", description: "Curriculum-aligned Japanese courses designed for university and college credit frameworks" },
        { heading: "JLPT / NAT Certifications", description: "Structured prep and practice tests for JLPT and NAT certifications" },
        { heading: "Club Activities", description: "Interactive Japanese language and cultural club activities for campus engagement" },
        { heading: "Faculty Development Programs", description: "Japanese language training and teaching methodology for college faculty" },
        { heading: "Japan Career Sessions", description: "Seminars on Japan career pathways, JLPT requirements, and visa opportunities" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who It Is For",
      items: [
        "Universities and engineering or degree colleges introducing Japanese programs",
        "Institutions looking to build student Japan career initiatives and language clubs",
        "Academic departments seeking structured credit courses or faculty development"
      ]
    }
  },
  "bilingual-hiring": {
    slug: "bilingual-hiring",
    title: "Hiring Bilingual Japanese Professionals | Recruitment Services | URJA",
    metaDescription: "Recruit qualified bilingual Japanese professionals, translators, interpreters, and engineers for your India-Japan business roles.",
    hubData: {
      title: "Hiring a Bilingual Professional",
      description: "Talent acquisition · Technical roles · Bilingual recruitment",
      for: "Companies Hiring Japanese Speakers"
    },
    hero: {
      h1: "Recruit qualified bilingual Japanese professionals",
      subline: "Find verified talent with both language proficiency and technical skills for your Japan-connected business requirements.",
      quickInfo: "Service type: Recruitment & Talent sourcing · Across technical and management roles"
    },
    whatIsCovered: {
      sectionTitle: "Recruitment Solutions",
      items: [
        { heading: "Bilingual Tech Hiring", description: "Software engineers, designers, and project managers with Japanese language skills" },
        { heading: "Translators & Interpreters", description: "Full-time or project-based professional linguists for your teams" },
        { heading: "Bilingual Business Professionals", description: "Sales, support, client relations, and management roles requiring Japanese fluency" },
        { heading: "Language Assessment", description: "Verify candidate language levels, communication abilities, and cultural readiness" },
        { heading: "End-to-end Sourcing", description: "Sourcing, screening, assessment, and placement support" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who We Assist",
      items: [
        "Subsidiaries & offices of Japanese organizations expanding their local teams in India",
        "Indian firms serving the Japanese market across IT, auto, and manufacturing",
        "Global enterprises looking to hire dedicated bilingual talent for Japan-focused projects"
      ]
    }
  },
  "translation-interpretation": {
    slug: "translation-interpretation",
    title: "Translation & Interpretation Services | Japanese to English & Hindi | URJA",
    metaDescription: "Professional Japanese translation and interpretation services for meetings, audits, legal documents, and corporate events.",
    hubData: {
      title: "Translation & Interpretation",
      description: "Document translation · Live interpretation · Audits & Meetings",
      for: "Companies and Institutions"
    },
    hero: {
      h1: "Professional Japanese Translation & Interpretation",
      subline: "Accurate, context-aware, and confidential services for business, legal, technical, and corporate requirements.",
      quickInfo: "Format: Document translation & Live interpretation · Remote"
    },
    whatIsCovered: {
      sectionTitle: "Services Offered",
      items: [
        { heading: "Document Translation", description: "Technical manuals, contracts, legal documents, presentations, and business reports" },
        { heading: "Consecutive Interpretation", description: "Live interpretation for business meetings, audits, client calls, and training sessions" },
        { heading: "Simultaneous Interpretation", description: "Real-time interpretation for conferences, large meetings, and corporate events" },
        { heading: "Technical & Medical Localization", description: "Accurate translation for specialized industries with subject-matter experts" },
        { heading: "Cultural Liaison", description: "Helping bridge communication nuances during high-stakes negotiations" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who We Work With",
      items: [
        "Corporate clients interacting with Japanese clients, auditors, or parent companies",
        "Legal & technical teams requiring precise document translation and audits",
        "Event organizers hosting conferences or corporate seminars requiring bilingual assistance"
      ]
    }
  },
  "business-japanese": {
    slug: "business-japanese",
    title: "Business Japanese Course for Professionals | URJA India",
    metaDescription: "Workplace Japanese — meetings, emails, business conversations, and professional etiquette for India-Japan roles.",
    hubData: {
      title: "Business Japanese",
      description: "Meetings · Emails · Professional expressions",
      for: "Working Professionals"
    },
    hero: {
      h1: "Japanese For The Workplace",
      subline: "Business Japanese is different from textbook Japanese. This program teaches what is actually used in professional environments.",
      quickInfo: "For working professionals · Online and offline "
    },
    whatIsCovered: {
      sectionTitle: "What You Learn",
      items: [
        { heading: "Business Conversations", description: "Meetings, introductions, requests — professional contexts" },
        { heading: "Professional Expressions", description: "Keigo, polite forms, level-appropriate language" },
        { heading: "Email Communication", description: "Structure, tone, vocabulary — Japanese business email" },
        { heading: "Phone and Video Calls", description: "Real-time communication in professional settings" },
        { heading: "Workplace Interaction", description: "Day-to-day office communication and team requests" },
        { heading: "Business Card Etiquette", description: "Meishi exchange and professional protocol" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who It Is For",
      items: [
        "Professionals with Japanese clients, suppliers, or partners",
        "Employees at Indian subsidiaries of Japanese companies",
        "IT, manufacturing, and service professionals in Japan-connected roles"
      ]
    }
  },
  "train-the-trainers": {
    slug: "train-the-trainers",
    title: "Japanese Language Trainer Course India | Train the Trainers | URJA",
    metaDescription: "Development program for aspiring and existing Japanese language trainers. Teaching methodology, lesson planning, classroom management, JLPT systems.",
    hubData: {
      title: "Train the Trainers",
      description: "Methodology · Lesson planning · JLPT systems",
      for: "Aspiring and Existing Trainers"
    },
    hero: {
      h1: "Train to Teach Japanese",
      subline: "For people who know Japanese and want to teach it well. Methodology, classroom practice, and JLPT preparation systems.",
      quickInfo: "Online · Minimum JLPT N3 Required OR B.A. in Japanese"
    },
    whatIsCovered: {
      sectionTitle: "What Is Covered",
      items: [
        { heading: "Teaching Methodology", description: "How to structure lessons for real learning" },
        { heading: "Lesson Planning", description: "Building progressive curricula for different levels" },
        { heading: "Classroom Management", description: "Pacing, engagement, varied learners" },
        { heading: "JLPT Preparation Systems", description: "How to prepare students effectively for N5–N1" },
        { heading: "Assessment Design", description: "Tests and feedback that actually help students progress" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who It Is For",
      items: [
        "Aspiring Japanese language trainers starting their teaching career",
        "Existing trainers wanting structured methodology",
        "Institutions building or upgrading their Japanese faculty"
      ]
    }
  },
  "business-culture": {
    slug: "business-culture",
    title: "Japanese Business Culture Training for Indian Professionals | URJA",
    metaDescription: "Japanese workplace culture, communication norms, and professional expectations for Indian professionals in Japan-connected roles.",
    hubData: {
      title: "Business Culture",
      description: "Etiquette · Hierarchy · Cross-cultural skills",
      for: "Teams and Individuals"
    },
    hero: {
      h1: "Japanese workplace culture — what to know before you walk in",
      subline: "Etiquette, hierarchy, communication norms, and expectations differ significantly from Indian workplaces. This program covers what matters.",
      quickInfo: "Format: Standalone workshop · Add-on to Business Japanese · Group corporate program"
    },
    whatIsCovered: {
      sectionTitle: "What is covered",
      items: [
        { heading: "Hierarchy and Seniority", description: "How decisions move through a Japanese organisation" },
        { heading: "Meeting Conduct", description: "Expectations, roles, how to participate" },
        { heading: "Communication Norms", description: "Direct vs indirect, reading the room" },
        { heading: "Client and Partner Interaction", description: "Building trust the right way" },
        { heading: "Workplace Etiquette", description: "Punctuality, requests, daily professional behavior" },
        { heading: "Cross-cultural Friction Points", description: "Where Indian and Japanese norms diverge" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who it is for",
      items: [
        "Professionals joining Japanese companies or teams",
        "Teams with Japanese business partners or clients",
        "Individuals preparing for Japan visits, postings, or business trips"
      ]
    }
  },
  "kaiwa": {
    slug: "kaiwa",
    title: "Japanese Conversation Course | Spoken Japanese Training India | URJA",
    metaDescription: "Practical spoken Japanese — everyday communication, listening, situational fluency, speaking confidence. All levels. Online and offline.",
    hubData: {
      title: "Conversation Japanese",
      description: "Spoken fluency · Listening · Real situations",
      for: "All Learners"
    },
    hero: {
      h1: "Spoken Japanese for real situations",
      subline: "For learners who understand Japanese but struggle to use it. Practice-first, situation-based.",
      quickInfo: "All levels · Online and offline"
    },
    whatIsCovered: {
      sectionTitle: "What is covered",
      items: [
        { heading: "Everyday Conversations", description: "Greetings, questions, responses" },
        { heading: "Listening Practice", description: "Native-speed audio, different accents" },
        { heading: "Situational Communication", description: "Travel, workplace, daily life" },
        { heading: "Speaking Confidence", description: "Structured practice, reduced hesitation" },
        { heading: "Natural Sentence Usage", description: "How Japanese is actually spoken" },
        { heading: "Cultural Communication Cues", description: "Register, formality, context" }
      ]
    },
    whoIsItFor: {
      sectionTitle: "Who it is for",
      items: [
        "Learners who have studied Japanese but rarely speak it",
        "Students preparing for Japan — study, internship, work",
        "Professionals who need to communicate naturally, not just formally"
      ]
    }
  }
};
