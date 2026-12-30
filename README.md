# Hi, I'm Thara Sivanandam

**M.S. Cybersecurity • Drexel University • GPA 3.86/4.0**

I’m looking for my first full-time engineering role in **cybersecurity, cloud security or AI security**. My projects include investigating network traffic, managing AWS access and building a cybersecurity Q&A assistant. I’m based in Westborough, Massachusetts and open to relocation.

[**Portfolio**](https://tharasivanandam.github.io/tharasivanandam/) · [**Resume (PDF)**](https://tharasivanandam.github.io/tharasivanandam/Thara_Sivanandam_Resume.pdf) · [**LinkedIn**](https://linkedin.com/in/thara-sivanandam)

## Selected projects

| Project | Highlights |
| --- | --- |
| **AI Cybersecurity Q&A Assistant** | Built an assistant with n8n and OpenAI that retrieves stored answers and tags questions by topic. Tested it with questions about phishing, passwords and firewalls. |
| **Quantum View Technologies – Simulated Cloud Audit** | Led a document review of six ISO 27001 controls across AWS and Azure. Identified gaps and proposed a remediation plan. |
| **SafePlay** | Child safety platform MVP in development since April 2025, with planned age verification, behavior monitoring and parental dashboards. |
| **Network Security & Digital Forensics Lab** | Analyzed packets with Wireshark and Scapy, simulated ARP poisoning and MITM in controlled labs, tested defenses and documented procedures. |

## Technical interests and skills

- **Cloud & infrastructure:** AWS, IAM, Linux, networking, cloud security, Terraform
- **Cybersecurity:** Wireshark, Scapy, Nessus, Rapid7, SIEM, incident response, Burp Suite, Qualys, Autopsy
- **Risk & compliance:** ISO/IEC 27001, NIST SP 800-53A, risk assessment, HIPAA considerations, data classification, disaster recovery
- **Programming & automation:** Python, Java, Flask, FastAPI, REST APIs, GitHub, n8n, OpenAI

## Education & professional development

- M.S. Cybersecurity, Drexel University (completed September 2026)
- B.E. Computer Science and Engineering, Velammal Institute of Technology (June 2024)
- Google Cybersecurity Professional Certificate (completed November 2024)
- AWS Certified Cloud Practitioner (exam preparation in progress)

**Work authorization:** F-1 OPT approved; eligible to apply for STEM OPT. No H-1B sponsorship required during authorized OPT and STEM OPT employment periods.

<details>
<summary>Portfolio repository setup and deployment</summary>

This recruiter-facing portfolio uses React 18, Vite, TypeScript, Tailwind CSS v3, Framer Motion, and tsParticles. The contact form opens an email draft unless VITE_WEB3FORMS_ACCESS_KEY is configured at build time.

### Local setup

```bash
npm install
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the app on pushes to `main` and publishes `dist` to GitHub Pages.

Manual deployment is also available:

```bash
npm run deploy
```

Portfolio content is maintained in `src/data/resume.ts` and the downloadable PDF is located at `public/Thara_Sivanandam_Resume.pdf`.

</details>
