# Hi, I’m Thara Sivanandam

In college, I built a Python assistant called Sophia to open apps, set reminders and manage a to-do list.

At Drexel, I built a second assistant to answer cybersecurity questions. One question I’d like to explore next is how to keep an assistant from sharing information a user shouldn’t have access to.

I just finished my master’s at Drexel and I’m looking for my first full-time engineering role in **cybersecurity, cloud security or AI security**. I’m based in Westborough, MA and open to relocation.

[Portfolio](https://tharasivanandam.github.io/tharasivanandam/) · [Resume (PDF)](https://tharasivanandam.github.io/tharasivanandam/Thara_Sivanandam_Resume.pdf) · [LinkedIn](https://linkedin.com/in/thara-sivanandam)

## What I’ve been working on

- **Cybersecurity Q&A assistant** — I used n8n and OpenAI to tag questions by topic and retrieve saved answers. I tested it with questions about phishing, passwords and firewalls.
- **SafePlay** — I’m designing a prototype to help parents spot potential risks in online games. The plan includes age checks and a dashboard for parents.
- **Network security lab** — I used Wireshark and Scapy to examine traffic during a simulated attack and check whether the defenses worked.
- **Cloud audit** — I led the technical review of a fictional company’s AWS and Azure documentation. We checked six ISO 27001 controls and I recommended which gaps to address first.

## Background

- M.S. in Cybersecurity, Drexel University · 2026 · GPA 3.86/4.0
- B.E. in Computer Science and Engineering, Velammal Institute of Technology · 2024
- Google Cybersecurity Professional Certificate · 2024
- Currently preparing for the AWS Certified Cloud Practitioner exam

**Work authorization:** F-1 OPT approved; eligible to apply for STEM OPT. No H-1B sponsorship required during authorized OPT and STEM OPT employment periods.

<details>
<summary>Portfolio repository setup and deployment</summary>

This site uses React 18, Vite, TypeScript, Tailwind CSS v3, Framer Motion, and tsParticles. The contact form opens an email draft unless VITE_WEB3FORMS_ACCESS_KEY is configured at build time.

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
