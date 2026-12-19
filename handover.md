# Handover: legal fixes and features (as of 2026-12-19)

This file hands the open work to another coding agent. Rules for whoever picks it up:
- Never push to `main`. Work on branches and open pull requests.
- Nothing goes live (merge, deploy, live database change) without the owner's yes.
- Never write the owner's personal age, or that the owner is a minor, in any file, commit, PR or page. Rules about users' ages stay as they are.

## Standing requirements (all projects)
- Every new project gets a full legal review: terms of service, privacy policy, cookie choices. Several passes, list real and possible risks, fix them.
- One strict version for all regions: Thailand PDPA, EU GDPR and ePrivacy, US (CCPA/CPRA, COPPA, Illinois BIPA, Texas CUBI, FTC), plus other strict countries (India DPDP from May 2027, Vietnam).
- The owner may later use users' behaviour data to improve products: policies must cover this, with consent.
- Data that may be collected: product behaviour (with consent), error and performance logs, optional feedback fields (name, where they came from), and possibly biometrics.
- Each site's repo has a `legalhandoff.md` with that site's legal fixes.
- Full drafts: Claude Doc "Strict legal drafts" (private to the owner).

## Biometrics and face data (docs only, NOT live)
Not going live until the owner consults the homeroom teacher, then the school, next year.
- Separate consent per feature. Face login is "allow once" per use.
- Event photo matching: one consent email per event/project to the student, plus a parent or guardian for users under 20. Only consenters are matched.
- Reference face templates: own opt-in, persist between events, deletable anytime, max 3 per person, deleted 12 months after last use.
- Graduation: email 30 days before auto-delete; deleted unless the person taps Keep. Keep lasts 12 months, renewable.

## Ownership
- owlwee builds the engines and management system; owlwee credit and copyright.
- The GI website is the data controller for its users' data (including any face data). owlwee is the processor. A data processing agreement and a subprocessor list (GitHub, Cloudflare, Supabase, Google) are needed.
- Who is named as each site's operator: to confirm with a lawyer or the school.

## Sites

### owlwee.co (owlwee-sudo/owlwee-on-site, private) - PR #2
- Strict policy, photo permissions for portfolio/blog/newsroom, privacy contact privacy@owlwee.co.
- Owner confirmed Cloudflare automatic builds are OFF. PR #2 can be merged.
- After merge: on the Mac, pull, edit two font lines in the account Worker, deploy.
- Still to do in Cloudflare: Email Routing for privacy@owlwee.co (destination inbox, rule, test mail; check first whether owlwee.co already receives mail elsewhere).
- Older commits d608e6f and d05e02e still hold old wording in history (not rewritten).

### maet (owlwee-sudo/maet, public) - PR #22 MERGED
- Health-sync consent with an age choice, strict policy, self-hosted fonts and map.
- Deploy from the Mac: `git pull` then `npx cf deploy .` in the maet folder.
- WAITING on owner's yes: database retention migration (refuse health data without a consent record; delete feedback logs after 90 days and messages after 12 months; delete maet accounts unused for 12 months).
- Optional: AGENTS.md says "Thai high-school students"; reword to "a student team" if the owner wants.

### GI Open House (owlwee-sudo/GI-online, public, gi-spsm.com) - PR #5
- Sign-up notice, two consent ticks, /privacy and /terms, deletion after 23 Feb 2027, self-hosted fonts, Google Forms section, the site's own forms and polls.
- Waiting on the owner to press Merge on GitHub; Cloudflare deploys on merge.
- Commit 8abee84 on the legal-handoff branch still holds old wording in history (public).

### BOOPS (owlwee-sudo/boops_Space, public) - PR #16 MERGED, not deployed
- Deploy from the Mac after pulling main: `node tools/build-site.mjs` then `npx wrangler deploy`.
- Check Web Analytics: exclude boops.owlwee.co, or fix the "zero analytics" line.

## Features in progress (branches only, nothing live)
1. GI forms and polls: built-in, customizable feedback/poll system for the GI site.
2. Canva-style portfolio editor (portfolio.owlwee.co): drag-and-drop design; photos of faces, blog and newsroom need one-time separate consent per use at sign-up. Includes a GitHub plugin so users can host project sites on custom URLs.
3. Work tracker and CV builder: new GI students track projects, impact, awards, activities; dashboard; feeds the portfolio.
- Before any of these launch: update privacy policies for the new personal data they collect.

## Cloudflare to-do for the owner
1. Automatic builds for owlwee.co: done (off).
2. Email Routing for privacy@owlwee.co, then send a test.
3. Web Analytics: exclude boops.owlwee.co.
4. Deploy BOOPS, maet and owlwee.co from the Mac. GI deploys on Merge.
