# Portfolio modernisation roadmap

Use the [audit](modernisation-audit.md) for baseline evidence and severity. The local branch is a review candidate. Publishing requires a separate release decision.

## 1. Reproducible build and dependency safety

**SEC1, OPS1 · prerequisite for release.** Start from 4dc7214 and use Node 24 LTS with the tracked npm lockfile. Keep the current App Router, TypeScript, Tailwind, React and Resend design. An isolated install with Next and eslint-config-next 16.5.3 plus targeted transitive updates brought npm findings from 21 to 12. A compatible npm audit fix without force addressed the remaining advisories, including the Resend dependency chain. React stays on 19.2.3. The local default Node 20.18 is below the updated eslint-visitor-keys requirement. Do not assume the hosting runtime matches the local machine.

- [x] Document setup and environment names. Constrain output tracing and Turbopack to the package directory.
- [x] Check the lockfile for supported platforms and run full and production-only npm audits.
- [ ] Repeat README checks in a clean preview matching the actual host. Confirm the deployed Node version, default branch mapping and previous known-good release with the owner.
- [ ] Add pull request checks for install, type checking, tests, lint and build after the CI provider is confirmed. Keep deployment separate.

**Exit criteria.** Reproducible supported runtime, passing checks and no unresolved high or critical dependency findings. Inspect hero and project image requests after any framework upgrade.

## 2. Reliable enquiries

**MAIL1, SEC2, SEC3 · depends on milestone 1 for release.** Use test credentials only in a controlled non-production environment. Never place mail keys in the browser.

- [x] Cap JSON at 32 KiB. Enforce 120, 254 and 5,000 character limits for name, email and message. Preserve the hidden bot field. Reject malformed input and avoid revealing configuration.
- [x] Only acknowledge provider acceptance with a returned ID. Retain drafts on failure and provide the existing direct email fallback. Test with mocked network calls.
- [ ] Once hosting is known, apply shared throttling to POST /api/contact with a trusted client identifier and a documented retry response. Avoid process-local counters in a distributed deployment.
- [ ] Verify the sender domain, destination, reply address and inbox delivery using an authorised test message. Check that repeat submissions during a pending request are blocked. Review privacy wording and retention with the owner.
- [ ] Check effective response headers at the edge. Trial a report-only content security policy against the actual image sources before enforcing restrictions.

**Exit criteria.** Bad input and bots do not send mail. Errors leave the user able to retry. Rate limits work across instances. One controlled submission arrives with the correct reply address.

## 3. Client and employer journeys

**SALES1, WORK1, UX1, SEO1 · depends on reliable contact.** Preserve the existing dark palette, portrait, CV, social links, root URL and all six original section anchors.

- [x] Add service descriptions and contact links, place examples before the skills inventory and retain hiring information.
- [x] Hide empty filter categories, retire unrelated demos and use local screenshots where available. Keep all four source links.
- [x] Add canonical and Open Graph metadata, robots and sitemap for the observed www host.
- [ ] Owner review of service wording, availability, response time, CV access, project dates, tags and signed-out demos. Obtain approved Django and Flask screenshots and an accessible work document. Add one verified case study with the problem, contribution and outcome. Avoid estimated client results.
- [ ] Validate the www redirect, social preview, crawler access and sitemap after a separately approved release. Add service areas only if provided by the owner.

**Exit criteria.** A visitor can reach the contact form from the first screen or services, and an employer can reach the CV, GitHub and experience. Every published link opens the intended resource. No existing hash breaks.

## 4. Accessibility, performance and maintenance

**A11Y1, PERF1, ARCH1 · depends on final content.**

- [x] Add a skip link, focus styles, menu state and Escape handling, live form feedback and reduced motion styling. Move static sections to server rendering. Reserve image space and provide responsive local image sizes.
- [ ] Verify Tab and Shift+Tab, Escape, zoom to 200% and 400%, Windows high contrast, reduced motion and NVDA with Chrome. Check text contrast of at least 4.5 to 1 for normal text and 3 to 1 for large text and meaningful control boundaries. Verify that sticky navigation does not obscure focus.
- [ ] Test on iOS Safari and Android Chrome including slow connections, failed external logos, keyboard entry and landscape navigation. Test both categories with representative fixtures.
- [ ] Compare repeated production-build traces on the same device and network profile. Inspect compressed JS, responsive image dimensions, cache headers and layout shifts. Use field data for Core Web Vitals if available. Review asset rights before self-hosting logos.
- [ ] Confirm unused exports, starter assets and packages before deleting them. Keep cleanup separate from runtime upgrades.

**Exit criteria.** No critical keyboard or reflow barriers. Record manual and automated results separately. Investigate any repeatable performance regression before release.

## Release and recovery

After the above checks, review the branch diff and preview with the owner. Confirm the exact deployment target, recovery procedure and previous release identifier. Obtain explicit permission before a push, merge or deployment. After an authorised release check the home page, anchors, image responses, metadata and enquiry failure rate. If a regression affects availability or enquiries, pause rollout and use the hosting provider’s approved rollback to the previous release. Preserve failure details without message contents or credentials.

## Commercial services implementation · 17 December 2026

This increment starts from the previously reviewed, uncommitted modernisation work on feature/portfolio-modernisation. Compare against that state when reviewing scope. No branch change, deployment or commit is part of this increment.

1. **Service catalogue and route.** Implemented typed data, server-rendered packages, separate maintenance, seven technical services, bespoke applications, process, strengths, FAQ, page metadata, structured data and sitemap entry. Depends on the existing App Router. The local route returned 200. TypeScript and ESLint passed. Verify the catalogue and rendering before release. Suggested commit — `feat: publish service catalogue and Sheffield services page`.
2. **Discovery.** Implemented the four homepage categories and dedicated navigation link, keeping the original services anchor and cross-page access to the portfolio. Depends on the new route. Local home HTML, lint and type checks passed. Suggested commit — `feat: connect portfolio navigation and homepage to services`.
3. **Enquiries.** Added an optional service selector with allowlisted public IDs. Existing requests without a service remain valid. The provider receives the catalogue name, with personal information confined to the POST body. Depends on the catalogue and existing mail handler. Verify correct selection, error recovery and a general enquiry. Suggested commit — `feat: preselect and validate services for contact enquiries`.
4. **Regression and release review.** Added price and enquiry regression tests. Production build, ESLint, tsc and eight tests passed. Chrome checks covered both pages at 320, 390, 768, 1024 and 1440 CSS pixels, all 12 service selections, the two general quote links, four preview links, FAQ keyboard interaction, form rejection and retry. The local production build returned 200 for robots and sitemap. No live email was sent. Suggested commit — `test: verify commercial pricing and service enquiries`.

**Approval gate.** Review prices, business wording and handover scope. Before publishing, verify real delivery to a controlled mailbox with explicit authorisation, agree a shared rate limit with the host and run manual assistive technology and real-device checks. Review the service changes separately from earlier dependency updates. Do not promote the local branch without approval.
