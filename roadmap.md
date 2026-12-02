# Roadmap

## Done (Nov 2, 2026)
- [x] Applied patch A (real deadlines only — no more invented closing dates in scraper).
- [x] Applied patch B (bid-readiness/alignment refactor across client + edge functions).
- [x] Applied patch C (remaining fixes; two hunks merged by hand: browse-tenders export toast).
- [x] Ran patch C's data fixes: 3 transport tenders re-labelled from Consultancy; invented estimates and expired-active counts already 0.
- [x] Recorded "Buyer: getting started" MP4 (51s) with visible cursor + click ripples; live on /tutorials; copy in Files.
- [x] Built the 10 legacy sitemap article pages at /blog/:slug (one re-slugged from e-GP to kenya-tender-portals-walkthrough, old URL 301s to it); listed on /blog; build OK.
- [x] Marketplace audit: features complete (provider directory, registration form, search, KSh 1,000/mo sponsored ads with Paystack + admin approval); only data was missing. Recorded "Marketplace and service providers" MP4 (40s, visible cursor) live on /tutorials; copy in Files. Sample provider row "TenderAlert Demo Supplier (Sample)" created for the video — delete anytime from the dashboard.

## Open (waiting on user / external)
- [ ] Email tender alerts not built.
- [ ] Older security warnings incl. leaked-password protection off.
- [ ] Remaining tutorials: supplier dashboard tour, marketplace, connect-your-apps, learning hub, community, plans/payments — record next.

## Current task (Nov 6, 2026)
- [ ] Verify Marketplace ad payments on the Paystack return, with server-side owner, amount, currency and payment-type checks.
- [ ] Publish all ten additional guides on the blog index and `/blog/:slug` pages; list them in the canonical blog sitemap and remove the stale e-GP URL.
- [ ] Validate the payment return wiring, article links and sitemap entries; commit the changes.
- [ ] Remove stale e-GP URLs and references; verify the replacement blog routes and sitemaps.
- [ ] Finish secure Paystack ad-return confirmation and test payment invariants.
- [ ] Triage and remediate the deep scan's 52 findings (25 errors, 27 warnings), prioritizing public privileged endpoints without breaking scheduled work.
- [ ] Reduce avoidable static asset requests and report the missing Vercel monthly usage measurements needed for a 200,000-request target.
