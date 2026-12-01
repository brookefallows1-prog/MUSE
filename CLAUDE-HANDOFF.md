# MUSE 1.0 RC1 — engineering handoff
Use this ZIP as the baseline, not a rewrite. Keep `muse.foundation.v1`, `muse-vaultcore` and project version 1 readable. Work in tested increments; back up fixtures before migration. No claim of production readiness until the gates below pass.

## Product contract
Hip-hop-first, beginner through professional. All tools unlocked; Easy/Creator/Master change presentation, not access. Just Create and Learn & Create, optional help, no forced tutorials. Four themes: Neon Underground, Platinum, Old School, Frequency. Wave Crown branding, cyan/lavender/magenta; tagline Your sound. Your rules. Your studio. Local-first, no telemetry or uploads by default.

## Destination-by-destination completion
1. Headquarters: useful project dashboard, resume, quick launch, shared transport.
2. Beat Playground: responsive live pads, velocity and quantization.
3. Beat Builder: independent patterns, swing, microtiming and fills.
4. Sound Vault: searchable 3,000 recipes currently synthesized approximations; improve sound quality, calibrated roots, BPM sync, tags and licensing provenance. Do not redistribute unlicensed samples.
5. Drum Lab: individual drum machines, layering and kit editing.
6. 808 Chamber: glide, tuning, distortion and bass design.
7. Melody Room: polyphonic piano roll, chords, scale assistance, note length and velocity.
8. Instrument Gallery: complete individual playable instruments, realistic articulation and controls.
9. Sample Laboratory: stereo imports, waveform, slicing, pitch/time stretch, non-destructive edits.
10. Sound Alchemy: modulation routing, synth presets, creative transformations.
11. Freestyle Booth: recording permissions, latency calibration, monitoring, overdubs, comping and recovery.
12. Arrangement Studio: independent patterns, clip drag/drop, zoom, automation, song sections and looping.
13. Mixing Room: verify every signal route, gain staging, real sidechain detector, meters and sends.
14. Mastering Suite: true-peak limiting, LUFS, reference listening, consistent export and stem policy.
15. Remix Factory: RC adds basic reverse/rotate preview/apply; complete non-destructive remix workspace.
16. Producer Academy: retain all 100 lessons; distinct exercises, audio demonstrations and meaningful feedback; optional completion.
17. Rhythm Arcade: retain 12 games and 50 challenges; distinct engines, replay, difficulty, hints, no public ranking.
18. Release Studio: metadata, credits, artwork and rights checklist, export validation; no false rights verification.
19. Producer Hall: full-song showcases, cross-project portfolio and accomplishments.
20. My Studio: themes, layout, identity, signature collections and privacy preferences across projects.

## Seven interfaces
Beat Canvas, Beat Grid, Performance Pads, Melody Painter, Wave Sculptor, Sound Sculptor, Professional Workbench. Share project/transport; implement genuine complexity modes and responsive portrait/landscape/desktop layouts. Verify edits, undo, keyboard, touch, screen reader and focus in each.

## Equipment and artwork
Stage 5 deferred. Create original cinematic artwork for all 20 destinations, nested screens, icons and individual equipment; interactive objects must be real controls, not flattened mockups. Use responsive crops, compressed assets, reduced motion, accessible labels. Ten equipment families, ten each: drums/percussion, bass/808, pianos/keyboards, guitars/plucked strings, orchestral/world, synthesizers/vocal, sampling/beat machines, mixing/effects, recording/mastering, creative production equipment. Recover approved individual equipment catalog from design history before finalizing; do not substitute generic knobs for working instruments. Existing icons are simple branding, not cinematic artwork.

## 36 creative tools
Sound DNA, Sound Roulette, Mood Mixer, Sound Comparison, Genre Explorer, My Sound; Beat Roulette, Beat Evolution, Magic Keys, Instant Jam, Groove Fingerprint, Humanize; Sample Mutation, Sound Morph, Vinyl Lab, Time Sculptor, Texture Forge, Frequency Painter; Beat Doctor, Beat Rescue, Layer Detective, Beat Anatomy, Mix Navigator, Mastering Lens; One-Touch Remix, Freestyle Booth, Beat Remix, Performance Playground, Live Effect Deck, Rhythm Shifter; Signature Kit, Creative Time Machine, Session Replay, Blank Canvas, Idea Vault, Creative Fusion. Implement actual transformations with isolated preview, compare, explicit accept and undo. Existing partial tools do not count as completion.

## Audio and storage engineering
Web Audio scheduler currently main-thread, synthesized instruments and shared repeated patterns. Evaluate AudioWorklet, 960 PPQ, voice limits for all source types, effect tail cleanup, clipping, sample cache and offline render memory. Test timing and export against reference signals. VaultCore currently full snapshots in IndexedDB, ten history states; move to transactional content-addressed audio assets with deduplication, migration journal, recovery and multi-tab locking. Preserve originals, validate imports before commit, add bulk archive restoration and quota handling. Encryption AES-GCM/PBKDF2 protects exported backups only; validate malformed inputs and wrong passwords, never overwrite on failure. Document browser eviction and origin changes.

## Mandatory release gates
Run npm test and JS syntax checks; deploy to staging HTTPS. Real Chromium/WebKit desktop and 390x844 mobile viewport tests, all 20 destinations and seven interfaces, no console errors, no clipped controls, keyboard and screen reader checks. Real iPhone Safari and installed PWA: play, record, permission denial, import, edit, mix, export and reopen. Verify WAV content and stems, timing, levels and silence; exercise all Academy and arcade activities. Test legacy migration with actual fixtures, multi-project switching, undo/redo, recovery after interruption, quota failure, encrypted roundtrip/wrong password/tampering, offline reload, update with active project, actual headers and service worker cache. Measure performance on representative large projects. Keep evidence and report failures. No production readiness until critical gates pass.
