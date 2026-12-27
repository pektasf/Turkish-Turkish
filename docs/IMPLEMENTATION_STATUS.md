# Implementation status

**Reviewed:** 2026-12-27

This is a code-readiness summary. It does not claim that a live payment account, teaching schedule, production database, or customer pilot has been set up.

## User-facing routes

| Area | Implemented experience | Boundary |
|---|---|---|
| Landing and free trial | English-first landing page, level-check CTA, sample A1 lesson, enquiry dialog | Enquiry is not a booking or sale |
| Courses and curriculum | Level catalogue, A1 path, unit navigation, lesson player, learning notes | A1 needs teacher/editor sign-off; A2–C1 are not complete paid courses |
| Placement and practice | Placement/skill checks, writing prompts, local speaking recording, lesson progress | Open writing/speaking is not an accredited or automatic proficiency judgment |
| Learner account | Student dashboard, saved profile settings, data export and deletion path | Requires full-stack auth/database configuration |
| Community | Invited class channels, posts, replies, report/block/unblock, moderator queue and decisions | Class membership and moderator assignment must be configured; no public global feed |
| Offers | Free, membership, club and private lesson paths described; interest forms | No checkout, recurring billing, cancellation/refund flow, booking, or confirmed schedules |
| Operations | Admin view for enquiries and placement results | No complete content CMS, payment operations, or commercial analytics console |

## Navigation and route handling

All 15 application routes are present in `client/src/navigation/siteNavigation.ts`; public/member pages receive the shared shell and operations pages use their restricted layouts. Header/footer and member navigation link to relevant learning, membership, community, and help routes. A static route smoke command checks the HTML response for every route. The full-stack route smoke additionally expects `/api/health` and should only be run against the backend server.

## Architecture in the current code

- React/Vite browser app with an Express/tRPC server.
- Drizzle database access and server-owned authorization for account, learning, community, and commerce foundations.
- Public pages distinguish preview/invitation from an active service; the front end does not grant paid access.
- Community channel reads and writes check active membership. Reports can be reviewed by an authorized channel moderator and hide/dismiss decisions are written to the community audit log.
- Current local preview command is `corepack pnpm dev:static`; it is front-end only. Full-stack mode requires local environment configuration and a reachable database.

## Release gates still outside the completed code slice

1. Approve A1 teaching content and finish the English learner-facing guidance throughout every unit.
2. Validate the product with a small invited learner group and measure sample completion, return visits, and interest in clubs/private lessons.
3. Choose and qualify a payment provider and business setup; implement checkout, verified webhooks, entitlements, renewals, cancellations, refunds, and paid-content server checks.
4. Configure a real class, teacher/host, moderator, event times, capacity, attendance and cancellation terms before inviting learners into live community or clubs.
5. Publish privacy, terms, support, refund and data-retention information appropriate to the actual service and jurisdictions.
6. Run end-to-end acceptance against a configured staging backend, including account deletion, authorization, moderation and payment failure cases.

Until these gates are done, the application is a reviewable product MVP and pilot foundation, not a production-ready paid academy.
