Photos and logos can be managed in **Admin → Media library**.

1. Choose a section or search for a placement. The editor describes the purpose of each photograph.
2. Upload a JPG, PNG, WebP or AVIF image under 8 MB, select a photograph from Eric's existing collection, or paste a Cloudinary image URL.
3. Review the preview, write descriptive alternative text and a caption, and adjust image focus when a background crop needs it.
4. Select **Publish media changes**. Uploading alone does not publish an image. Publishing saves the placements in MongoDB and invalidates the public page and layout caches.
5. To undo a placement, select **Restore this placement's default**, then publish again.

The library covers hero slides, About, education, the professional portrait, skills, certifications, awards, conferences, languages, articles, contact, the photo journal, Jasper's feature photo, organization logos, and the loading/sign-in portrait. Organization logo placements are shared across the site's cards and organization shortcuts. The supplied official Jasper emblem is included by default and can also be replaced through the library. The separate profile portrait used for the admin account remains editable under Profile & story.

The default professional image is Eric's individual navy-blazer portrait, replacing the outdoor group image alongside “Knowledge in service of others.” Existing personal photographs remain available for other appropriate contexts through the collection picker.

Media changes are separate from profile edits. Drafts survive switching between dashboard sections; failed saves keep the draft available for retry. File uploads use the authenticated Cloudinary upload endpoint. Media publication uses the authenticated same-origin `PUT /api/admin/site` route. Unknown placements, unsupported image sources, missing alternative text and invalid crop settings are rejected server-side. `GET /api/admin/site` is authenticated and sends `Cache-Control: no-store`.

Navigation retains a direct link for each main section, with a separate submenu button. Home exposes introduction and milestones; About exposes story, values, biography and education; Experience exposes work, leadership, skills, certifications, awards, conferences, languages, interests and the CV; Projects exposes Jasper and learner impact; Insights exposes articles and the photo journal; Contact exposes the form and social profiles. Submenus support pointer, touch, keyboard arrows, Escape and outside dismissal. The main mobile menu remains a single column.

Persistence checks use a separately named `eric_ayamba_qa_media_*` database and restore their test overrides. They do not write to the published portfolio database. Test database creation and cleanup are performed by the local verification session; no database name or credentials are committed.
