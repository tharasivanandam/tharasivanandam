export type IconKey = 'cloud' | 'shield' | 'code';

export type Stat = {
  value: string;
  numericValue?: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
};

export type SkillBar = {
  label: string;
  value: number;
  color: 'navy' | 'slate' | 'teal';
};

export type ExperienceEntry = {
  date: string;
  title: string;
  org: string;
  location: string;
  badge: string;
  icon: IconKey;
  bullets: string[];
};

export type Project = {
  title: string;
  subtitle: string;
  category: string;
  status: string;
  role: string;
  dates: string;
  summary: string;
  tech: string[];
  bullets: string[];
  architecture: string[];
};

const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const sectionIds = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const personalInfo = {
  "name": "Thara Sivanandam",
  "subtitle": "M.S. Cybersecurity | Drexel University | GPA 3.86 / 4.0",
  "roles": [
    "Cybersecurity",
    "Cloud Engineering",
    "Cloud Security",
    "AI Security"
  ],
  "tagline": "I’m looking for my first full-time role in cybersecurity, cloud engineering, cloud security or AI security.",
  "resumeUrl": withBase('Thara_Sivanandam_Resume.pdf'),
  "profileIllustration": withBase('assets/thara-cloud-security.webp'),
  "stats": [
    {
      "value": "3.86",
      "numericValue": 3.86,
      "decimals": 2,
      "label": "GPA/4.0",
      "sublabel": "Drexel"
    },
    {
      "value": "6",
      "numericValue": 6,
      "label": "ISO Controls",
      "sublabel": "Assessed"
    },
    {
      "value": "2",
      "numericValue": 2,
      "label": "Cloud Platforms",
      "sublabel": "AWS & Azure assessment"
    },
    {
      "value": "2",
      "numericValue": 2,
      "label": "Degrees",
      "sublabel": "Completed"
    }
  ],
  "ctas": {
    "work": "View My Work",
    "resume": "Download Resume"
  },
  "links": {
    "email": "thara0523@gmail.com",
    "linkedin": "https://linkedin.com/in/thara-sivanandam",
    "github": "https://github.com/tharasivanandam",
    "location": "Westborough, MA"
  }
};

export const about = {
  "headline": "How I got interested in security",
  "paragraphs": [
    "I recently completed my M.S. in Cybersecurity at Drexel University, building on my undergraduate background in Computer Science and Engineering. My interest in security grew from wanting to understand how systems work, what makes them vulnerable and how those vulnerabilities can be prevented.",
    "During my master’s, I spent time working with network traffic, analysing packets, simulating attacks in controlled environments and exploring how security controls work in practice. What interested me most was how something as simple as a misconfiguration or an unnecessary permission could leave an entire system exposed.",
    "That naturally drew me towards cloud security. As more organisations move their applications and infrastructure to the cloud, I became particularly interested in identity and access management, secure configurations and protecting cloud environments. I’ve also been exploring AI security, especially how applications can use AI while keeping sensitive information protected.",
    "My background in Python development, along with my experience in security labs, cloud environments and security assessments, has given me a foundation I’m excited to build on professionally.",
    "I’m currently looking for entry-level opportunities in cybersecurity, cloud engineering, cloud security and AI security. I’d love to work with a team where I can contribute, learn from experienced professionals and explore these areas further.",
    "Tools I’ve worked with: AWS, Linux, Python, Terraform, Wireshark, Nessus, Rapid7, Burp Suite and n8n."
  ],
  "quickFacts": [
    {
      "label": "Location",
      "value": "Westborough, MA"
    },
    {
      "label": "Relocation",
      "value": "Open to relocation across the United States."
    },
    {
      "label": "Interests",
      "value": "Cybersecurity, cloud engineering, cloud security and AI security"
    },
    {
      "label": "Work preferences",
      "value": "On-site, hybrid or remote"
    }
  ],
  "orbitBadges": [
    "AWS",
    "Python",
    "IAM",
    "Wireshark",
    "Forensics",
    "Automation"
  ]
};

export const skills = {
  "focus": [
    {
      "label": "Cloud Security & Infrastructure",
      "description": "AWS, Linux, networking, IAM, cloud security coursework and hands-on labs."
    },
    {
      "label": "Network Security & Forensics",
      "description": "Packet analysis, ARP/MITM detection, Wireshark and Scapy in controlled labs."
    },
    {
      "label": "Risk & Compliance",
      "description": "Document-based assessment, ISO 27001, NIST SP 800-53A and remediation planning."
    },
    {
      "label": "Python & Automation",
      "description": "Data processing, file handling, internal tools and workflow automation."
    },
    {
      "label": "AI & Application Security",
      "description": "n8n and OpenAI Q&A project, web security testing and vulnerability assessment."
    }
  ],
  "badges": {
    "Cloud & Infrastructure": [
      "AWS",
      "Linux",
      "Networking",
      "IAM",
      "Cloud Security",
      "Terraform"
    ],
    "Programming & Automation": [
      "Python",
      "Java",
      "Flask",
      "FastAPI",
      "REST APIs",
      "GitHub",
      "n8n",
      "OpenAI"
    ],
    "Network Security": [
      "Wireshark",
      "Scapy",
      "Packet Analysis",
      "ARP Poisoning",
      "MITM Detection"
    ],
    "Security Tools & Forensics": [
      "Nessus",
      "Rapid7",
      "SIEM",
      "Incident Response",
      "Digital Forensics",
      "Autopsy",
      "Burp Suite",
      "Qualys"
    ],
    "Risk & Compliance": [
      "Risk Assessment",
      "ISO/IEC 27001:2022",
      "NIST SP 800-53A",
      "HIPAA",
      "Data Classification",
      "Disaster Recovery"
    ]
  },
  "evidence": [
    {
      "label": "Cloud threat assessment",
      "detail": "Compared security options for a hybrid cloud migration."
    },
    {
      "label": "Cloud audit",
      "detail": "Reviewed six controls and listed the evidence missing for each."
    },
    {
      "label": "AI automation",
      "detail": "Built a workflow that tags questions and finds saved answers."
    },
    {
      "label": "Network security",
      "detail": "Tested defenses against ARP poisoning in an isolated network."
    }
  ]
};

export const experience: ExperienceEntry[] = [
  {
    "date": "Jan 2026 - Sep 2026",
    "title": "Cloud Security Labs",
    "org": "Drexel University",
    "location": "Philadelphia, PA",
    "badge": "Graduate projects",
    "icon": "cloud",
    "bullets": [
      "Practiced giving users access to AWS resources through IAM policies.",
      "Compared ways to protect a hybrid cloud during migration, including how to handle insecure APIs and unapproved software.",
      "Reviewed how teams use cloud logs, backups and failover to investigate incidents and restore services."
    ]
  },
  {
    "date": "May 2025 - Aug 2025",
    "title": "Network Security & Digital Forensics",
    "org": "Drexel University",
    "location": "Philadelphia, PA",
    "badge": "Graduate lab",
    "icon": "shield",
    "bullets": [
      "Used Wireshark and Scapy to trace connection problems and spot packet loss.",
      "Simulated ARP poisoning in an isolated lab, tested defenses and wrote up the steps for classmates."
    ]
  },
  {
    "date": "Jun 2021 - Aug 2021",
    "title": "Python Intern (Remote)",
    "org": "Global Techno Solutions",
    "location": "Chennai, Tamil Nadu, India",
    "badge": "Professional internship",
    "icon": "code",
    "bullets": [
      "Wrote Python scripts to process data and work with files.",
      "Helped maintain internal tools by debugging and improving existing Python functions."
    ]
  }
];

export const projects: Project[] = [
  {
    "title": "AI Cybersecurity Q&A Assistant",
    "subtitle": "Finding answers to security questions",
    "category": "AI & Workflow Automation",
    "status": "Completed",
    "role": "Developer (Academic Project)",
    "dates": "Jul 2026",
    "summary": "I built a chat assistant that looks up saved answers to questions about phishing, passwords and firewalls.",
    "tech": [
      "n8n",
      "OpenAI",
      "Automated Workflows",
      "Data Tables",
      "AI Tags",
      "Trust Indicators"
    ],
    "bullets": [
      "Connected an n8n workflow to a table of sample questions and answers.",
      "Used OpenAI to tag questions by topic and tested the answers the assistant returned."
    ],
    "architecture": [
      "Chat input",
      "->",
      "n8n AI agent",
      "->",
      "Q&A data table",
      "->",
      "Response"
    ]
  },
  {
    "title": "SafePlay",
    "subtitle": "Parental controls for online gaming",
    "category": "Product Development",
    "status": "MVP In Development",
    "role": "Personal Project",
    "dates": "Apr 2025 - Present",
    "summary": "I’m building SafePlay to help parents spot potential problems while their children play online games.",
    "tech": [
      "Child Online Safety",
      "Product Design",
      "Parental Monitoring",
      "MVP Planning"
    ],
    "bullets": [
      "I started working on SafePlay while studying cybersecurity at Drexel.",
      "My plans for the prototype include age checks, activity monitoring and a dashboard for parents."
    ],
    "architecture": [
      "Age verification (planned)",
      "|",
      "Behavior monitoring (planned)",
      "|",
      "Parental dashboards (planned)"
    ]
  },
  {
    "title": "Quantum View Technologies",
    "subtitle": "Simulated cloud audit",
    "category": "Cloud Security",
    "status": "Completed",
    "role": "Technical Assessment Lead (Academic Team)",
    "dates": "Winter 2026",
    "summary": "Our team reviewed a fictional company’s AWS and Azure documentation. I led the technical review to see which security controls the company could support with evidence.",
    "tech": [
      "ISO/IEC 27001:2022",
      "NIST SP 800-53A",
      "AWS & Azure",
      "Risk Assessment",
      "Audit Evidence",
      "GRC"
    ],
    "bullets": [
      "Of six ISO 27001 controls, three were partially met and three were unmet.",
      "I documented what was missing and recommended which gaps to address first."
    ],
    "architecture": [
      "Define scope",
      "->",
      "Examine documents",
      "->",
      "Assess six controls",
      "->",
      "Prioritize remediation"
    ]
  },
  {
    "title": "Sophia",
    "subtitle": "A Python desktop assistant",
    "category": "Python Development",
    "status": "Completed",
    "role": "Undergraduate Academic Project",
    "dates": "Undergraduate Year 3",
    "summary": "I built Sophia in my third year of college to handle small tasks on my computer.",
    "tech": [
      "Python",
      "Task Automation",
      "Application Control"
    ],
    "bullets": [
      "Added commands to open applications and set reminders.",
      "Built a to-do list so users could keep track of tasks."
    ],
    "architecture": [
      "User input",
      "->",
      "Python assistant",
      "->",
      "Applications / Tasks / Reminders"
    ]
  }
];

export const education = [
  {
    "degree": "Master of Science in Cybersecurity",
    "school": "Drexel University",
    "location": "Philadelphia, PA",
    "gpa": "3.86 / 4.0",
    "dates": "Mar 2025 - Sep 2026 (Completed)",
    "highlights": ["Cybersecurity Q&A assistant", "AWS access management", "Network traffic analysis", "Simulated cloud audit"]
  },
  {
    "degree": "B.E. in Computer Science and Engineering",
    "school": "Velammal Institute of Technology",
    "location": "Tamil Nadu, India",
    "gpa": "3.43 / 4.0",
    "dates": "Oct 2020 - Jun 2024",
    "highlights": ["Sophia virtual assistant", "Python scripting", "File handling", "Task automation"]
  }
];

export const certifications = [
  {
    "name": "AWS Certified Cloud Practitioner (CLF-C02)",
    "issuer": "Amazon Web Services",
    "status": "Exam Preparation – In Progress",
    "colour": "#FF9900",
    "note": "Certification preparation; credential not yet earned.",
    "active": true
  },
  {
    "name": "Google Cybersecurity Professional Certificate",
    "issuer": "Google via Coursera",
    "status": "Completed – November 2024",
    "colour": "#4285F4",
    "note": "Covers Linux, SQL, Python, SIEM and incident response.",
    "active": false
  }
];

export const contact = {
  "headline": "Let's Talk",
  "subheadline": "I’m based in Westborough, Massachusetts and open to relocation across the United States. If you’re hiring for an entry-level role, I’d love to hear about your team.",
  "subjects": [
    "Job Opportunity - Cloud Security",
    "Job Opportunity - Cloud Engineering",
    "Job Opportunity - Cybersecurity",
    "Job Opportunity - AI Security",
    "Job Opportunity - Infrastructure Operations",
    "Job Opportunity - IT Operations",
    "General Inquiry"
  ],
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  },
};

export const footer = {
  copyright: '\u00a9 2026 Thara Sivanandam. All rights reserved.',
};
