# Verification ? 29 October 2026

Production build and TypeScript checks passed. Eleven end-to-end tests passed against the local production server.

Verified behavior:

- Dark is the first-visit default; manual light/dark choices persist.
- Circular portrait and responsive cards stay within 320, 375, 768, 1024 and 1440 pixel viewports in both themes.
- Three-line mobile navigation includes the four supplied social profiles and public email/telephone links.
- Inclusivity button remains visible on mobile; larger text and reduced motion persist and reset correctly.
- Story carousel next/previous controls work without automatic playback.
- Card headings open the native detail panels; search, categories and empty results work.
- Login Show/Hide password preserves the entered value.
- Configured credentials, protected endpoints, profile saves, initiative create/update/delete and sign-out passed. Temporary initiative removed.
- Contact messages reach the private inbox. Temporary verification messages removed.
- Contact email and phone were saved to the site record in MongoDB.

Latest local Lighthouse mobile simulation:

| Category | Score |
| --- | ---: |
| performance | 74 |
| accessibility | 100 |
| best-practices | 100 |
| seo | 100 |

Lighthouse reported a slower-than-expected CPU calibration warning. These local scores are lab observations, not production guarantees. Performance remains below a 90-point target; verify on the production host and representative devices. The optimized build uses server-rendered portfolio content and small client components for navigation, filters, inclusivity settings, theme, carousel and contact submission. Decorative portrait rotation runs on hover rather than continuously.

Reports and screenshots live in ignored test-results/. Set the real HTTPS production domain before building for launch.
