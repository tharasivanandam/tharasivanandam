# Hi, I’m Thara Sivanandam

I recently completed my M.S. in Cybersecurity at Drexel University, building on my undergraduate background in Computer Science and Engineering. My interest in security grew from wanting to understand how systems work, what makes them vulnerable and how those vulnerabilities can be prevented.

During my master’s, I spent time working with network traffic, analysing packets, simulating attacks in controlled environments and exploring how security controls work in practice. What interested me most was how something as simple as a misconfiguration or an unnecessary permission could leave an entire system exposed.

That naturally drew me towards cloud security. As more organisations move their applications and infrastructure to the cloud, I became particularly interested in identity and access management, secure configurations and protecting cloud environments. I’ve also been exploring AI security, especially how applications can use AI while keeping sensitive information protected.

My background in Python development, along with my experience in security labs, cloud environments and security assessments, has given me a foundation I’m excited to build on professionally.

I’m currently looking for entry-level opportunities in cybersecurity, cloud engineering, cloud security and AI security. I’d love to work with a team where I can contribute, learn from experienced professionals and explore these areas further.

Tools I’ve worked with: AWS, Linux, Python, Terraform, Wireshark, Nessus, Rapid7, Burp Suite and n8n.

Open to relocation across the United States.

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
