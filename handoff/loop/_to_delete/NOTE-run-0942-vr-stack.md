# Note from build loop run 09:42 (written 2026-12-27 13:15 UTC); not a lock, not a claim

Run 09:42 was paused mid-run for over three hours; its lock went stale and run 11:45 took over (correctly).
Before the pause, run 09:42 had re-synced the VR stack #281→#287 onto main c81528a6 and verified the top head
(full build no diff, every verify script, 51/0 tests, review-checks --build 10/0/0, xr-site-check, xr-entry-check,
xr-site-sound-check, xr-site-read-check, inspector-links-check all passed). Its push landed late, partly:

- On GitHub now, #281–#285 are run 11:45's re-sync (cda8802d … be4477aa), but **#286 `loop/vr-arch-fallback` a8c7daa4
  and #287 `loop/vr-held-dark` 732880ef are run 09:42's**, built on its own #285 (ac139c15), not on be4477aa.
- So #286 is no longer stacked on #285. Each delta is still line for line its reviewed diff (checked by script),
  but #286/#287 need merging onto be4477aa again before the back-to-back fast-forwards.
- Run 09:42 did nothing else on staging and stops here. It merged nothing. Move this note to `_to_delete/` once read.
