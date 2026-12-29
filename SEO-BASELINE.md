# OEN Digitals SEO baseline and release record

## 29 December 2026

Production was ready at 20:32:52 UTC. Vercel assigned oendigitals.co.uk to deployment `dpl_7NFh38Mc7SWW8xFoTtUC5UhLhWgB` in project `oen-digitals01`. The release used the 83 build inputs from the successful preview `dpl_DP168N5i5nRtKKFycSM45QQUkDro`. The matching local source commit is `bfcf78d26b16a2c444b071c0575e89e57594b473` on `seo/phase-1-banner-removal`. No Git push accompanied this direct Vercel deployment. Reconcile the branch before deploying from main again.

The previous production deployment is `dpl_38J7nHgJNa4sdrXCP1BojNKXsQAa`. The recovery commit `6e5bb3528c8066fe7ad5ff41a69d6b6041ce217c` remains on local main and is the parent of the release commit. An authorised operator can redeploy this commit if needed. No rollback was performed.

### Pre-release Search Console baseline

The figures come from the supplied 29 December audit. The original reporting window and full query list were not supplied. For comparisons, reuse the original query filters and equal reporting windows. Record genuine enquiries separately from search clicks and exclude the test below.

| Measurement | Baseline | 28 Jan 2027 (30 days) | 27 Feb 2027 (60 days) | 29 Mar 2027 (90 days) |
| --- | --- | --- | --- | --- |
| Impressions for “small business web design Pembrokeshire” | 1 | | | |
| Impressions across ten supplied queries | 62 | | | |
| Clicks across ten supplied queries | 0 | | | |
| Homepage indexed | Yes | | | |
| Website design page indexed | Unknown | | | |
| Pricing page indexed | Unknown | | | |
| Genuine enquiries | Not supplied | | | |

### Live verification

- All eight sitemap pages returned 200 and matched the verified HTML byte for byte. Each had its own production canonical and consistent business data. No Halloween references or residential address appeared in the business data.
- The live GET for /complaints-procedure returned HTTP 301 with Location /complaints. The destination returned 200. The www homepage returned 308 to the apex.
- The three site images, favicon and social image matched the production build. The sitemap and robots.txt returned 200.
- One labelled test, OENQA2912P1, was submitted through the live form endpoint. Formspree returned HTTP 200 and acknowledged it. Its notification was confirmed in the connected Gmail inbox at 20:34:55 UTC. Exclude this test from lead counts.

### External follow-up

- A correction request was sent to Thomson Local by email on 29 December to remove the obsolete public street address and display Haverfordwest, Pembrokeshire as the service area. Awaiting confirmation of the edit.
- Google Business Profile sent the November 2026 performance report in December. This supports prior verification. Current owner-side status still needs checking.
- The updated [sitemap](https://oendigitals.co.uk/sitemap.xml) is live. Resubmission and individual indexing requests for [home](https://oendigitals.co.uk/), [website design](https://oendigitals.co.uk/website-design-pembrokeshire) and [pricing](https://oendigitals.co.uk/pricing) remain pending Search Console access. HTTP success alone does not confirm indexing.
