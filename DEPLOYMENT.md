# MUSE Stage 19 deployment and recovery

1. Before updating, open every important project, save it, and export its individual JSON backup or encrypted project backup from VaultCore. Keep passwords separately. The unencrypted all-project archive is additional evidence, not a directly restorable backup in this build.
2. Extract this ZIP. Deploy the directory containing index.html and netlify.toml to your existing Netlify site (same HTTPS origin). For Git deployment, use publish directory `.` and no build command. For manual drag-and-drop, upload the extracted directory; `_headers` is supplied for manual deployment.
3. Open the HTTPS URL. Confirm project names and recordings, save, reload, and test WAV export. A new domain or browser profile will not inherit old storage; restore individual backups there.
4. On iPhone Safari, use Share > Add to Home Screen. On compatible Chromium browsers use Install MUSE when offered. Open online first, then close and reopen; check Offline shell active. Test airplane mode, reopen, play, edit and save, then reconnect. Installation and storage behavior vary by browser; test the installed context separately.
5. Updates wait until all old MUSE tabs close. Save and back up first. Do not clear website data to update. Increment the service worker cache version whenever changing shipped assets. Cache cleanup only targets MUSE shell caches, not IndexedDB.
6. Recovery: use Restore in the transport for an individual JSON or encrypted backup; provide the password when requested. Check restored audio and export again. Never delete the original backup until verified. Local database is not encrypted. Browser eviction, private mode and device loss remain risks.

## Verification gates
Check actual response headers, manifest and service worker MIME types on Netlify; verify microphone permission, audio playback, exports, offline reload, updates, persistence, wrong-password rejection and mobile layout. No live Netlify deployment or iPhone test was performed. Static tests do not establish offline runtime behavior. Stage 18 outstanding features remain outstanding.

Performance changes: external stylesheet permits independent caching; versioned shell caches avoid repeated network fetches after activation. No measured speedup claimed. No changes to audio engine or storage schema.
