# donatocorbacio.dev — MVP Specification

Status: draft, 2026-12-15. Open items are marked **[OPEN]**.

## Goal

A personal portfolio that helps Donato Corbacio get software development roles and professional collaborations. A recruiter must understand the profile in under a minute. A tech lead must be able to dig into the architecture, testing and security decisions of BCM.

## Audience

1. Recruiters and HR: they need the role, the stack, the experience and a CV download.
2. Tech leads, CTOs and engineering managers: they need the BCM case study, the code and the reasoning behind decisions.
3. Possible collaborators: they need to know which skills are available and how to get in touch.

## Positioning

- Title: **Software Developer | Java, Python & Applied AI**
- Availability line: "Open to software development roles and professional collaborations."
- Two pillars with equal weight: backend with Java and Spring Boot; applied AI with Python (machine learning, generative AI). Being consolidated: React, TypeScript, Next.js.
- The mechatronics years are a short mention, never the focus.

## Pages (MVP)

| Route | Content |
|---|---|
| `/` | Hero, selected project (BCM), experience, skills, about, education, contact |
| `/projects/bcm` | BCM case study (see below) |
| `/privacy` | Short privacy note for the features the site actually has |

Secondary projects (store-sales-project, BCM v1 thesis) appear as compact entries on the homepage. No placeholder cards.

## BCM case study: reading levels

1. **Summary** (for recruiters): the problem, the solution, a screenshot, the live demo, the stack.
2. **Engineering** (for tech leads): architecture diagram, multi-tenancy, security, testing, local AI, deployment.
3. **Context**: development methodology (including the use of AI assistants), lessons learned, limitations and status. Source code is published for evaluation under a proprietary licence.

## Content rules

- No invented experience, metrics, clients or certifications.
- Every number about BCM must come from a CI run or a report, and carry the date it was measured. **[OPEN]** None is verified yet.
- No skill percentages or progress bars. Skills are grouped by evidence (professional use, personal projects, consolidating).
- No confidential business-plan, financial or personal data in this repository.

## Non-functional requirements

- Static site (`output: 'export'`), no backend, no database, no cookies, no trackers.
- Accessibility: WCAG 2.2 AA as a reference (semantic HTML, keyboard navigation, visible focus, contrast, reduced motion).
- Performance: mostly Server Components, local fonts, optimised images, minimal client JavaScript.
- SEO: Metadata API, canonical URLs, sitemap, robots.txt, Open Graph, `Person` structured data limited to verified facts.
- Security: HTTPS (required by the `.dev` TLD), security headers set by the host, dependencies scanned.

## Internationalisation

English and Italian under `/en` and `/it`, with typed TypeScript dictionaries and no i18n library. **[OPEN]** Which language ships first, if the release is progressive.

## Hosting

A free static host with automatic deploy on push to `main`. DNS stays at the current registrar. The BCM production VM is not touched. **[OPEN]** Choice between Cloudflare Pages and GitHub Pages, after checking their current terms.

## Out of scope for the MVP

Blog, newsletter, CMS, analytics, contact form, chatbot, dashboards, elaborate animations.

## Acceptance criteria

- The production build succeeds and the site works on desktop and mobile.
- All links work, the CV downloads, and the BCM demo is reachable.
- Typecheck, lint, unit and smoke tests pass, and the results are reported as actually run.
- No confidential data in the repository or the build output.
- Donato can explain every main technical decision.

## Open items

- [ ] Web versions of the CVs without phone number, personal email and consent line
- [ ] Photo
- [ ] `dc@donatocorbacio.dev` confirmed working
- [ ] Verified BCM metrics with dates (the AI CV says "5,000+ automated tests": to verify before reuse)
- [x] Diploma details (from the CV)
- [x] Links internship title: "Machine Learning Intern", as in the CV
- [ ] Visual direction (mockups first)
- [ ] Hosting provider
