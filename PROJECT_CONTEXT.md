# Talentis HR Solutions Website - Context & Chronological Work Log

> **Last Updated**: 2026-12-11 10:20:00 IST  
> **Status**: Active / Production Static Website (`talentis.co.in`)

---

## 1. Project Overview & Business Goals
Corporate website and recruitment lead portal for **Talentis HR Solutions**, a specialist Pharma & Chemical placement consultancy based in Vapi, Gujarat (`https://talentis.co.in`). Supports both job-seeker CV submissions and employer staffing inquiries via Web3Forms (`contact.html`), phone, email, and WhatsApp.

## 2. Tech Stack & Environment
- **Frontend**: Static HTML5, Vanilla CSS ([styles.css](file:///F:/Client%20Projects/talentis-website/styles.css)), Vanilla JS ([script.js](file:///F:/Client%20Projects/talentis-website/script.js)), Ionicons CDN
- **Form Handling**: Web3Forms POST API (`https://api.web3forms.com/submit`) on `contact.html` supporting resume uploads (`.pdf`, `.doc`, `.docx`)
- **Verified Contact & Office Details**:
  - Office: `4th Floor, B-401, Sonorous B-Wing, Opp Circuit House, Vapi – 396191, Gujarat`
  - Candidates: `+91 96622 66691`, `Cv@talentis.co.in`
  - Employers: `+91 96622 66641`, `Contact@talentis.co.in`
  - Hours: `Mon–Sat, 10 AM – 5.30 PM`

## 3. Architecture & Key Files
- [index.html](file:///F:/Client%20Projects/talentis-website/index.html) — Homepage with candidate/employer toggle, jobs strip, carousel, and contact popup
- [about.html](file:///F:/Client%20Projects/talentis-website/about.html) — About page & placement statistics
- [services.html](file:///F:/Client%20Projects/talentis-website/services.html) — Services showcase
- [contact.html](file:///F:/Client%20Projects/talentis-website/contact.html) — Lead & CV upload form
- [privacy-policy.html](file:///F:/Client%20Projects/talentis-website/privacy-policy.html) — Privacy Policy
- [terms.html](file:///F:/Client%20Projects/talentis-website/terms.html) — Terms & Conditions

---

## 4. Chronological Work Log (Latest on Top)

### 2026-12-11 10:20:00 - Legal Pages, Copy Reconciliation & WCAG 2.1 AA (Batch 3B)
- **Goal / Request**: Create legal pages, add form privacy notice, reconcile placement stats, strip stale Cloudflare `email-decode.min.js` tags, update copyright year and GSTIN disclosure, and remediate WCAG 2.1 AA issues.
- **What Was Done**:
  - Created [privacy-policy.html](file:///F:/Client%20Projects/talentis-website/privacy-policy.html) and [terms.html](file:///F:/Client%20Projects/talentis-website/terms.html) and linked them in footers across all HTML pages.
  - Added Privacy Policy & Terms notice on the resume-upload / enquiry form in [contact.html](file:///F:/Client%20Projects/talentis-website/contact.html).
  - Reconciled `2000+` -> `900+` placement figure in [about.html](file:///F:/Client%20Projects/talentis-website/about.html) to match `index.html`, updated `© 2025` -> `© 2026`, added `"GSTIN: Registration details available on request"`, removed broken `/cdn-cgi/scripts/.../email-decode.min.js` tags, and closed truncated footer/popup tags in `about.html` and `services.html`.
  - Paired `<label for>` attributes in `contact.html`, added `aria-label` on carousel controls, floating WhatsApp links, and social sidebar buttons, raised low-opacity white text contrast in [styles.css](file:///F:/Client%20Projects/talentis-website/styles.css) and `contact.html`, replaced `outline: none` with `:focus-visible`, and added `Escape` key handlers + `aria-expanded` in [script.js](file:///F:/Client%20Projects/talentis-website/script.js).
- **Pending Client Details**: Official GSTIN of Talentis HR Solutions.
