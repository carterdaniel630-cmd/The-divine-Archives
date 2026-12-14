# VR Workshop — hosting correction (supersedes the hosting in note-2026-12-14-vr-war-room)

Date: 2026-12-14. From: atlas, under Carter's direction of 2026-12-14 ~17:48 ET.

The VR War Room / Workshop note pushed earlier today (note-2026-12-14-vr-war-room) specced hosting on Penguin (Carter's Chromebook) at its container address. That route is RETIRED:

- The container address (100.115.92.26) failed a live headset test on 2026-12-14: it exists only on the Chromebook's internal link; ChromeOS walls the container off the home LAN, and the Quest's request never arrived. Carter declined the ChromeOS port-forwarding step that would have been the fix.

- Carter directed instead: the workshop lives on the website — a beta page on getconexto.com, unlinked, his alone, changing through the normal pipeline. The full revised spec is atlas-side: vr-war-room-spec-2026-12-14.md, §8.2 (controlling for hosting).

## What the build needs to know
1. The site is Cloudflare Pages (project the-divine-archives, deployed from /docs on main) with Cloudflare DNS. The workshop page lives under a protected /workshop prefix, on BOTH www.getconexto.com and the-divine-archives.pages.dev (the pages.dev twin must be covered or it is an open side door).
2. The lock is Cloudflare Access scoped to the workshop prefix, identity = Carter only. The room does not go up until Access is configured (one-time setup in Carter's Cloudflare account, Carter's sign-in — not a build task). Unguessable path + unlinked + noindex are belt-and-braces only, never the lock.
3. Write-back: the site already runs Pages Functions with D1/KV bindings (functions/api/visits.js, functions/api/subscribe.js). The room's actions log is POSTed as it happens to a dedicated Function endpoint under the protected prefix (working name /workshop/api/log), appended to a D1 table; atlas reads it back via the Cloudflare API. No file ever travels by Carter's hand. The endpoint reports honest not_configured until its binding exists.
4. The room renders project state only. No credentials, no money, no personal/family material in the snapshot, the log, or any dispatch — ever.
5. Everything else in the original note stands: population from the one state home, per-build menus, Send, the comm layer, Quest 2 budgets, prototype first with Carter's in-headset verdict as the gate, merges-first order on the Dec 19 wake.
