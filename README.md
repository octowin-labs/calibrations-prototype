# Capital Calibration — homepage design prototype

A standalone, responsive HTML/CSS/JavaScript design, with no build process or framework. Open index.html directly or publish the main branch root using GitHub Pages (Settings → Pages → Deploy from a branch → main / (root)).

This is a design proof, not a replacement for the live Laravel site. It deliberately includes noindex/nofollow and a prototype notice. The enquiry button links to the existing contact page; phone and email links use the published customer-facing details. Nothing is submitted or collected by this prototype.

Product, workshop and logo images are referenced directly from the existing website to preserve the real company's branding. These should be copied into local optimized assets when integrating the design into Laravel. All service facts and contact details come from the existing Capital Calibration website; confirm before publishing production changes. The next phase would apply the design to Blade layouts, existing service routes and the actual contact form, and remove prototype-only indexing restrictions from production.

The hero image is a temporary manufacturer photograph of the Seaward PrimeTest 250+, supplied for the prototype. Confirm permission or replace it with original photography before production use.

Google rating and review count (4.8/5, 77 reviews) were verified on 23 December 2026. Update the two displayed counts together when refreshing the rating. Review excerpts are attributed to their Google authors; the links open the original review dialogue. The review figure is a snapshot, not a live feed.

## Full prototype
Main routes: /calibration/, /repairs/, /instruments/, /about/, /location/, /contact/, /terms/. All routes are static directory index pages and use relative URLs to work on GitHub Pages and within a subdirectory. Main site pages have a consistent header and footer. Contact and landing forms validate fields locally for demonstration; they neither send nor collect information. Existing service content has been adapted from the live site; terms are carried over as supplied, not legal advice or newly drafted policy. Confirm free quotes, pricing, service scope, current accreditations and image permissions before production.

### Landing pages
Four pages under /calibration/: pat-testers, multifunction-testers, same-day, instrument-calibration-essex. Each has identical content slots: targeted title, intro, single image, subheading, two short paragraphs, three service bullets, rating and the same focused enquiry form. The content model is saved in data/landing-pages.json for future CMS/template integration. It is a reference schema, not a live CMS; generated HTML is committed for static hosting. Footer links on the full site make the pages easy to find. Landers themselves have only a full-site navigation link and enquiry/call actions.
