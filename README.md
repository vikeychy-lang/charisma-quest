# PersonaPro (starter build)

## Run and deploy
Upload this folder, as is, to any HTTPS static host. Locally: `python3 -m http.server`, then open http://localhost:8000.

## Add content
Append `lesson(...)` entries in `data.js`, in order within each pillar. Each one also adds a quiz question.

## Included / not included
Included: 5 lessons and 5 quiz questions. Not included: the other 35 lessons, 15 more questions, confetti, automated tests.

## Limits
- Leaderboard is local demo data. Real ranks and the Top-3 ad-free perk need a backend (e.g. Firebase Auth + Firestore, ranks computed server-side).
- AI Coach: the keyless Pollinations endpoint is legacy and may fail. A publishable key from enter.pollinations.ai uses the newer API. The key stays in this tab only. The live call is untested.
- Voice input varies by browser and may not work in iOS home-screen apps. A muted device cannot be detected.
- The sync code hash detects damage, not cheating.

## QA (to do: not yet run in any browser or device)
- Switch all 3 languages; tab through every control.
- Complete lesson p0 #1 twice: XP stays 25 and #2 unlocks.
- Miss a quiz question, then re-practice it.
- Change the device date to check the streak.
- Export, reset, import. Try a damaged code.
- Load once, go offline, reload.
- Check the console on Chrome and Safari (Android, iOS, desktop).
