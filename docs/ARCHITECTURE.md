# ALR Connect — Architecture

## Application
- Next.js App Router with TypeScript.
- Public pages are rendered from the `src/app` route tree.
- Shared visual styles live in `src/app/globals.css`.
- Reusable components belong in `src/components`.
- Domain logic and validation belong in `src/lib`.

## Planned domain modules
- Membership: applications, status review, member profiles and consent.
- Content: announcements, articles, notices and editorial approval.
- Events: event listings, registration and attendance.
- Media: image/video metadata, moderation and archive.
- Opportunities: education, scholarships and careers.
- Finance: approved public summaries, with sensitive records access-controlled.
- Administration: accounts, roles, audit trail and settings.

## Data and security
TiDB Cloud is the intended relational database. Use a migration-managed ORM layer and validate all external input on the server. Authentication and role-based authorization must be enforced server-side for every protected operation.

Member records, contact details, credentials, internal minutes, bank details and supporting financial documents are private by default. Public financial summaries require leadership approval before publication.

## Integrations
- Groq: optional server-side AI features only; no API key in browser code.
- Cloudflare: DNS, CDN and security at launch.
- Render: application hosting target.
- Cloudinary or equivalent: managed media storage.
- Email provider: optional transactional notifications.

## Governance
The website is an ALR communication channel. Official statements and sensitive organizational information require the appropriate leadership authorization. The ICT, Media & Publicity Committee provides technology, media and publicity support; it is not the organizer of the Liberian Food Festival.
