# Legal handoff: BOOPS (boops.owlwee.co, Android app)

Prepared 19 December 2026 from a three-pass review: (1) a full read of `site/legal.html`; (2) claims checked against `site/`, `web/`, `pwa/` and owlwee.co's policies, which also say they cover BOOPS; (3) a final pass over the drafts. Not legal advice.

Replacement text: Claude Doc "Strict legal drafts" (https://claude.ai/artifact/2E9cpg6LBAVTeap3hJwi43), sections A–C.

BOOPS keeps health readings on the device and sends nothing to a server, which is the safest setup. The risks are contradictions between documents.

## Actual risks (true today)

| # | Problem | Law | Fix |
|---|---|---|---|
| 1 | legal.html says "zero analytics beacons" and that pages load nothing from other servers, but owlwee.co's Privacy Policy says Cloudflare Web Analytics runs on all owlwee.co subdomains, "BOOPS included". One of the two is false. | FTC s.5 (deceptive claims), GDPR Art. 5(1)(a) | Check Cloudflare dashboard → Web Analytics. Exclude boops.owlwee.co, or change legal.html to mention the cookie-free visit counter. |
| 2 | Two different liability rules: legal.html says the authors are never liable for anything (in capitals), while owlwee's Terms (which cover BOOPS) set a cap with legal carve-outs. A total exclusion isn't enforceable for consumers in Thailand or the EU, and the clash makes both weaker. | Thai Unfair Contract Terms Act B.E. 2540, EU consumer law | Replace section 6 with "BOOPS is covered by the owlwee Terms of Service" plus the medical disclaimer. |
| 3 | Questions and takedowns go to GitHub Issues, which are public, so a privacy request would be posted publicly. | PDPA s.23, GDPR Art. 12 | Point privacy requests to `privacy@owlwee.co`; keep Issues for code. |

## Potential risks

| # | Problem | Law | Fix |
|---|---|---|---|
| 4 | The camera pulse check and optional facial-behaviour tracking are on-device today. If any face or camera data is ever uploaded, biometric and health laws apply. | Illinois BIPA, Texas CUBI, Washington My Health My Data Act, GDPR Art. 9 | Keep it on-device. Policy update and opt-in consent first if that changes. |
| 5 | Health and wellness tools likely to be used by teenagers. | Brazil Digital ECA, DPDP (under-18s), COPPA | No analytics in BOOPS for under-18s; keep "not a medical device" visible. |
| 6 | No LICENSE file. legal.html says "all rights remain with the authors", but the team members aren't named as rights holders. | Copyright | Pick a licence (for example MIT) or a team agreement. **[Lawyer, optional]** |

## Practice changes

- [x] Analytics (item 1): BOOPS now promises no analytics and enforces it. `tools/build-site.mjs` adds a Content Security Policy to every page outside `/app/` (`/app/` already had one), so no outside script or beacon can run or send data, even if Cloudflare Web Analytics' automatic setup is switched on for the zone. Still to do in the Cloudflare dashboard: Web Analytics → exclude `boops.owlwee.co` (or turn off automatic setup for it), and owlwee.co's Privacy Policy must stop saying "BOOPS included".
- [x] Section 6 of legal.html replaced (item 2): points to the owlwee Terms of Service, plain-language "as is" with the legal carve-outs, no all-caps total exclusion.
- [x] Privacy contact changed to `privacy@owlwee.co` (item 3); GitHub Issues only for code bugs, with a warning that they're public.
- [x] Privacy section rewritten (items 4 and 5): host connection data disclosed, no cookies and the device storage listed, crew Wi-Fi Direct sharing described, face data never leaves the device and any change needs a policy update plus separate consent each time, under-13s and under-20s, rights and the PDPC.
- [x] Licence wording (item 6): rights stay with the team members credited on the Team page. Choosing an open-source licence is still a team decision. **[Team / lawyer, optional]**
- [ ] `privacy@owlwee.co` must receive mail before or right after this goes live (Cloudflare Email Routing, free).
- [ ] Check that https://owlwee.co/privacy/ and https://owlwee.co/terms/ are the live addresses of the owlwee policies.
- [ ] Lawyer check of the whole page and the owlwee Terms it relies on. **[Lawyer]**

`site/` builds to `dist-site/`, so this file at the repo root isn't published.
