# OEN Digitals SEO Phase 1

29 December 2026 · Local branch `seo/phase-1-banner-removal`

The baseline combines read-only production requests with a build of the original branch. The revised results describe the local production build. No deployment or external account changes were made.

## What changed

| Check | Before | Revised build |
| --- | --- | --- |
| Halloween offer | The offer was date-controlled. The hero still referenced pumpkin artwork and the campaign could be forced. | Removed the campaign components, theme, override and artwork references. The original artwork remains in the source asset library. |
| Links from home to website design | 0 | 3 plain links in navigation, the web design card and footer |
| Homepage navigation | Services and Process jumped to sections. Pricing was in the footer. | Website Design, Digital Support, How It Works, Pricing, About and Contact are available on small and large screens. |
| Homepage focus | Wales in the title, with Pembrokeshire and Wales in the heading | Pembrokeshire in the title and H1, Haverfordwest in the introduction, £650 in the description |
| Service page | No price in the cost FAQ and a future projects placeholder | £650 starting price, written quote and pricing link. The example uses the existing anonymous healthcare practice story, with no new client identifiers or performance figures. |
| Business data | Mixed brand casing and £150–£1,500 | OEN Digitals and £150–£3,000, covering lessons through ecommerce. The Facebook URL matches the footer. Locality only, with no street or postcode. |
| Complaints | Two self-canonical pages. Footer and sitemap disagreed. | Only /complaints appears in the sitemap and build. Vercel's local route compiler returned 301 with Location /complaints for /complaints-procedure. |
| Initial HTML | 9 pages, including the duplicate. Image tags pointed at source files. | 8 pages. Each has one H1, a title, description, self-canonical URL, matching Open Graph URL and published image paths. |
| Zoom | maximum-scale=1 | Zoom limit removed |
| TypeScript | Six errors in campaign code | Passed |

The existing React framework, enquiry form, cookie controls and robots.txt were retained. The two prerender entry points now use the same route metadata. The homepage and service copy remains in the HTML before JavaScript runs. Existing entrance animations still use JavaScript.

## HTTP evidence and release checks

Unauthenticated GET requests to the live apex domain returned 200 for /, /website-design-pembrokeshire, /pricing, /how-it-works, /complaints and /complaints-procedure. All six responses contained a title, description, H1 and self-referencing canonical. The www homepage returned 308 to https://oendigitals.co.uk/.

After an approved deployment, verify that the old complaints URL returns 301 in one hop and /complaints returns 200. Recheck the four commercial pages and sitemap on production, then submit the sitemap and inspect the design page in Search Console. Indexing and ranking changes have not been measured. Directory listings, Google Business Profile and new service pages are outside Phase 1.

## Reproduce locally

Use Node 24 and the locked project dependencies. No test script existed in package.json. Run the new checks after the build.

```sh
npm run typecheck
npm run build
node seo.test.mjs
git diff --check
```

The build logged existing warnings about the tooltip source map and React's fetchPriority attribute. Neither stopped prerendering.
