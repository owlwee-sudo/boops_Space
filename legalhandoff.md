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

- [ ] Web Analytics scope checked (item 1)
- [ ] Section 6 of legal.html replaced (item 2)
- [ ] Privacy contact changed to email (item 3)

`site/` builds to `dist-site/`, so this file at the repo root isn't published.
