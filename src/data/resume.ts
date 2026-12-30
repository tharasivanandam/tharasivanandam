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
    "Cloud Security",
    "AI Security"
  ],
  "tagline": "I’m a recent Drexel graduate looking for my first full-time engineering role. I’m interested in cybersecurity, cloud security and AI security.",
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
  "headline": "From network traffic to AI applications",
  "paragraphs": [
    "I earned my master’s in cybersecurity at Drexel University. In the lab, I used Wireshark to investigate suspicious traffic and practiced managing access to AWS resources.",
    "I also built a cybersecurity Q&A assistant with n8n and OpenAI. That project sparked my interest in how AI applications handle sensitive data and who can access it.",
    "During my Python internship, I wrote scripts to process data and files and helped improve existing internal tools."
  ],
  "quickFacts": [
    {
      "label": "Location",
      "value": "Westborough, MA"
    },
    {
      "label": "Work authorization",
      "value": "F-1 OPT approved; STEM OPT eligible to apply"
    },
    {
      "label": "Interests",
      "value": "Cybersecurity, cloud security & AI security"
    },
    {
      "label": "Work preferences",
      "value": "Open to relocation, on-site, hybrid or remote"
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
      "detail": "Developed a risk matrix and recommended hybrid-cloud and network virtualization controls."
    },
    {
      "label": "Cloud audit",
      "detail": "Assessed six security controls through document review and proposed a phased remediation roadmap."
    },
    {
      "label": "AI automation",
      "detail": "Configured n8n workflows with database-backed Q&A retrieval, AI tags and trust indicators."
    },
    {
      "label": "Network security",
      "detail": "Simulated ARP poisoning and MITM in a controlled lab, tested defenses and documented findings."
    }
  ]
};

export const experience: ExperienceEntry[] = [
  {
    "date": "Jan 2026 - Sep 2026",
    "title": "Cloud Security Labs & Graduate Coursework",
    "org": "Drexel University",
    "location": "Philadelphia, PA",
    "badge": "Academic coursework and applied projects",
    "icon": "cloud",
    "bullets": [
      "Practiced managing user access and permissions in AWS labs and worked with Linux, Nessus and Rapid7.",
      "Studied shared responsibility, SIEM, cloud logging, incident response, backups, failover and recovery time and recovery point objectives (RTO/RPO).",
      "Built a cloud migration risk matrix addressing Shadow IT and insecure APIs, and recommended hybrid-cloud and SDN/NFV security controls.",
      "Evaluated access, encryption and data classification policies using the AWS Well-Architected Framework, HIPAA considerations and PDCA."
    ]
  },
  {
    "date": "May 2025 - Aug 2025",
    "title": "Network Security & Digital Forensics (Hands-on Lab)",
    "org": "Drexel University",
    "location": "Philadelphia, PA",
    "badge": "Controlled academic laboratory experience",
    "icon": "shield",
    "bullets": [
      "Analyzed network traffic with Wireshark and Scapy to identify anomalies, packet loss and connection issues.",
      "Simulated ARP poisoning and man-in-the-middle attacks in controlled labs, tested defenses and documented procedures for other students."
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
      "Supported existing Python tools and functions by debugging and optimizing legacy code, using modular logging and error handling to improve maintainability.",
      "Developed scripts for data processing, file handling and automation of repetitive manual workflows."
    ]
  }
];

export const projects: Project[] = [
  {
    "title": "Quantum View Technologies",
    "subtitle": "Simulated AWS and Azure security audit",
    "category": "Cloud Security",
    "status": "Completed",
    "role": "Technical Assessment Lead (Academic Team)",
    "dates": "Winter 2026 • Report March 17, 2026",
    "summary": "A document-based academic assessment of a hypothetical organization’s AWS and Azure cloud security posture and readiness to handle Controlled Unclassified Information (CUI).",
    "tech": [
      "ISO/IEC 27001:2022",
      "NIST SP 800-53A",
      "AWS & Azure",
      "Risk Assessment",
      "Audit Evidence",
      "GRC"
    ],
    "bullets": [
      "Led the technical assessment section and produced a Security Assessment Report based on document review and workshop scenarios.",
      "Assessed six ISO/IEC 27001 Annex A controls: cloud services, configuration management, logging, monitoring, network segmentation and business continuity. Three were partially satisfied and three were unsatisfied.",
      "Documented gaps, evidence requirements and a phased remediation roadmap. The academic assessment did not include live configuration testing or interviews."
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
    "title": "AI Cybersecurity Q&A Assistant",
    "subtitle": "Question retrieval and automated tagging",
    "category": "AI & Workflow Automation",
    "status": "Completed",
    "role": "Developer (Academic Project)",
    "dates": "Jul 2026",
    "summary": "Built a cybersecurity question-and-answer assistant in n8n using OpenAI and automated workflows for collecting, tagging and retrieving sample Q&A entries.",
    "tech": [
      "n8n",
      "OpenAI",
      "Automated Workflows",
      "Data Tables",
      "AI Tags",
      "Trust Indicators"
    ],
    "bullets": [
      "Configured database-backed question retrieval, AI-generated tags and trust indicators for sample cybersecurity entries.",
      "Tested chatbot responses using cybersecurity questions about firewalls, phishing and passwords, documenting the workflow and results."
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
    "subtitle": "Child Safety Platform for Digital Gaming & Social Media",
    "category": "Product Development",
    "status": "MVP In Development",
    "role": "Personal Project",
    "dates": "Apr 2025 - Present",
    "summary": "An in-development child safety and parental monitoring platform aimed at helping children stay safer while gaming online and using social media.",
    "tech": [
      "Child Online Safety",
      "Product Design",
      "Parental Monitoring",
      "MVP Planning"
    ],
    "bullets": [
      "Started developing the MVP in April 2025 during the master’s program.",
      "Planned the MVP around age verification, behavior monitoring and parental dashboards. These are planned features rather than claims of a completed deployment."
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
    "title": "Sophia",
    "subtitle": "Python-Based Virtual Assistant",
    "category": "Python Development",
    "status": "Completed",
    "role": "Undergraduate Academic Project",
    "dates": "Undergraduate Year 3",
    "summary": "A Python virtual assistant developed during the third year of undergraduate study for everyday application control and task automation.",
    "tech": [
      "Python",
      "Task Automation",
      "Application Control"
    ],
    "bullets": [
      "Developed application control and routine task automation features using Python.",
      "Implemented reminders, to-do list management and basic symptom input."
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
  "subheadline": "I’m open to entry-level engineering opportunities in cybersecurity, cloud security and AI security. I’m based in Westborough, Massachusetts and open to relocation, on-site, hybrid or remote work. My F-1 OPT is approved and I’m eligible to apply for STEM OPT.",
  "subjects": [
    "Job Opportunity - Cloud Security",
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
  builtWith: 'Built with Passion',
};
