# OEN Digitals release review

29 December 2026 · [Protected preview](https://oen-digitals01-84yo7w00w-dally2025s-projects.vercel.app) · Vercel project `oen-digitals01`

**Recommendation — approve the verified candidate subject to the limits below.** Production is unchanged. The preview is `dpl_DP168N5i5nRtKKFycSM45QQUkDro`. The working changes on `seo/phase-1-banner-removal` are uncommitted. Branch HEAD alone is still the existing live revision. Use the verified working files when preparing the release.

## Evidence

| Check | Result |
| --- | --- |
| Build | Node 24 production build, TypeScript, all 10 SEO tests and Git whitespace check passed. Vercel built the preview successfully. |
| Preview identity | All 83 submitted build inputs matched Vercel file identifiers. The first upload lost an image. The replacement used file hashes and passed. Only the replacement preview is a release candidate. |
| Browser | Chromium 158 at 1440 × 900 and touch emulation at 390 × 844. The fixed navigation cleared the homepage heading at both widths. Website Design, How It Works, Pricing, Digital Support, About and Contact reached their destinations. How It Works was reconfirmed at 390 px with an explicit wait and click after a timing ambiguity on tap. |
| Forms | Both homepage forms at both widths blocked blank required inputs and invalid email addresses. Valid entries generated POST requests to the existing Formspree endpoint with name, email, subject and message. Requests were intercepted locally. No test enquiry was sent. Formspree acceptance, success page and inbox delivery remain untested. |
| Sitemap and metadata | Hosted sitemap returned 200. All eight unique URLs returned 200 on the hosted preview with one matching production canonical, page-specific metadata and one H1. No legacy complaints URL in the sitemap. |
| Structured data | Both JSON-LD blocks parsed on each page. The publisher references the same OEN Digitals business, with £150–£3000, Haverfordwest and no street or postcode. This verifies content, not eligibility for search features. |
| Images | All three hosted PNGs returned 200 with the expected file lengths. The local browser decoded all page images. Logo, services and about images had natural widths of 500, 1536 and 1424 px. No seasonal artwork in the rendered homepage, including with the campaign override. |
| Redirects | The Vercel routing library compiled the configured rule and the local HTTP test returned 301 to /complaints, then 200. The authenticated hosted fetch of /complaints-procedure returned identical HTML to /complaints. It followed redirects automatically. An unauthenticated request hit Vercel sign-in, so the hosted first-hop status remains unobserved. Live www returned 308 to the apex, which returned 200. |

Browser interactions used the local production build. The hosted initial HTML matched the local files on all eight routes, apart from the Vercel feedback script on the homepage. Vite's local SPA fallback served the homepage canonical for extensionless deep links. Direct authenticated requests to the hosted preview confirmed that Vercel serves the correct individual pages. The hosted checks are authoritative for routing.

## Rollback and release

The live alias and production history both identify READY deployment `dpl_38J7nHgJNa4sdrXCP1BojNKXsQAa` at commit `6e5bb3528c8066fe7ad5ff41a69d6b6041ce217c` on main. The commit is also available locally.

If the release fails, an authorised operator can restore that deployment from the project’s production history or redeploy the recorded commit. Recheck the alias, homepage, pricing and contact form. The connector denied the rollback-candidate query and CLI authentication was unavailable. Instant rollback eligibility and execution permissions are unverified. No rollback was attempted.

After release approval, verify that the release contains the tested files. Recheck the public legacy URL without following redirects, then check its destination, the eight sitemap URLs and the contact flow. Confirm receipt with an authorised test enquiry before claiming end-to-end delivery.
