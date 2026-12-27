# Commerce and community readiness audit

**Reviewed:** 2026-12-27  
**Scope:** Static review of the current workspace source. No live payment, member, or database data was accessed.  
**Purpose:** Identify what must exist before the platform can charge for subscriptions/courses or open social features.

## Findings

| Area | Present in code | Still missing for a real launch |
|---|---|---|
| Plans | `academy_plans` stores active plans, currency, amount, interval, and metadata. `billing.plans` returns active rows. | Owner/admin plan management, public pricing rules, checkout creation, and price history/change controls. |
| Member access | `user_entitlements` stores plan, status, source, provider IDs, period end, and revocation time. `billing.mine` reads a learner’s rows. | A trusted grant/revoke lifecycle and a single server policy that decides which lessons, courses, and community actions each entitlement permits. |
| Payments | `payment_transactions` and `payment_webhook_events` tables exist. Webhook event recording is idempotent by provider/event ID. | Provider integration, signature verification, processing/retry state transitions, transaction-to-entitlement updates, checkout return verification, refunds, cancellations, and customer self-service. Recording an event alone does not grant or remove access. |
| Learning | Server-owned lesson IDs and prerequisite checks exist. Lesson completion requires an authenticated user. | The completion route does not check a paid entitlement. Before any paid content is published, access must be enforced server-side for every content fetch and mutation; hiding a lesson in the browser is not authorization. |
| Community | Invited class, active membership, channels, posts, comments, user report/block flows, moderator queue and hide/dismiss decisions are implemented. Channel/post access requires active class membership; moderator decisions are audited. | Public/member product entitlements are not connected to class membership. Posts and comments are visible immediately; a public feed is not ready without configured moderators and demonstrated response capacity. Mute is not a complete user-facing flow. |
| Conversation clubs | Live lesson and booking tables exist. | No learner discovery, schedule, capacity, booking/cancellation, reminder, host workflow, or subscription-inclusion check is wired into the application router. |

## Evidence in the code

- `server/routers.ts`: the billing router exposes plan listing and a learner’s entitlements only. There is no checkout or payment-provider webhook route.
- `server/db.ts`: payment webhook events can be recorded once by provider/event ID; this does not process an event into an entitlement.
- `server/routers.ts`: `lessonProgress.complete` validates a catalog lesson and prerequisites, then records completion. It does not authorize by plan or entitlement.
- `server/routers.ts` and `server/db.ts`: community posts/comments require active class membership; users can report/block, and authorized channel moderators can review reports and hide/dismiss content with audit events. New content is visible immediately before a report, so invitation and moderation coverage remain necessary.
- `drizzle/schema.ts`: report, block, mute, entitlement, transaction, payment-event, live-lesson, and booking tables are foundations, not proof that the user flows exist.
- `client/src/pages/Membership.tsx` and `CommunityPreview.tsx`: public pages accurately identify checkout, live social feed, club schedule, and registration as unavailable.

## Required launch sequence

1. **Freeze product permissions.** Define a small set of server-owned product codes and capabilities: free A1 access, subscription access, standalone course access, and optional live-club credits. Keep a paid course’s content inaccessible until its entitlement exists.
2. **Choose the merchant/payment route.** Confirm seller eligibility, supported geography, recurring-payment support, currencies, settlement, refunds, and customer support before selecting an adapter. Do not put provider secrets in client code.
3. **Implement provider-neutral billing state.** Add a verified order/checkout record and explicit entitlement transitions. Webhook signatures must be verified, events idempotently processed, and unknown or out-of-order events handled without granting access.
4. **Add course entitlements.** A course purchase should grant only that course. A subscription should grant the advertised capabilities only for the active period. Cancellation and failed renewal behavior must be specified and tested.
5. **Build community safety before opening posts.** Add report, block, mute, moderator queue, decisions, audit trail, and abuse-rate limits. Respect blocks in post and comment reads and writes. Keep invited classes closed until an operator can moderate them.
6. **Build club scheduling separately from group chat.** Define time zone, host, seat capacity, waitlist, cancellation, and attendance rules. Test race-safe booking and verify the entitlement or paid booking before confirming a seat.
7. **Run sandbox acceptance.** Verify success, duplicate webhook, delayed webhook, declined payment, renewal failure, cancellation, refund, expired access, and account deletion. Keep test and production credentials isolated.

## Payment-provider direction to evaluate

This is a shortlist, not a completed legal, tax, or provider-eligibility review.

- **iyzico** is the most direct first candidate for a Turkey-based launch that needs local checkout and recurring subscriptions. Its official docs describe subscription products/plans, checkout/API initiation, and recurring-payment webhooks; the subscription feature must be enabled for the merchant, and the documented subscription flow is card-based. Sources: [iyzico subscription integration](https://docs.iyzico.com/urunler/abonelik/abonelik-entegrasyonu), [iyzico subscription transactions](https://docs.iyzico.com/urunler/abonelik/abonelik-entegrasyonu/abonelik-islemleri).
- **Paddle** can reduce international tax and billing operations as a Merchant of Record, and its supported-supplier page does not list Türkiye among unsupported countries. However, Paddle says it is built for software companies and is not a fit when the primary offering is human services such as coaching or access to an expert community. Because this product includes teacher-led learning and conversation clubs, obtain written eligibility confirmation before considering it. Sources: [Paddle supported countries](https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle), [Paddle acceptable-use policy](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle).
- **Stripe** should not be assumed available for a Turkish business account. Its current global availability page lists supported account countries and does not list Türkiye; a foreign account requires the relevant legal entity, tax ID, physical presence, phone, identity, and physical bank account. Sources: [Stripe global availability](https://stripe.com/global), [Stripe requirements for another country](https://support.stripe.com/questions/requirements-to-open-a-stripe-account-in-another-country?locale=en-GB).

**Working direction:** Keep the app’s billing domain provider-neutral. Evaluate iyzico first for a Türkiye-based local launch, then assess a separate international route if the business structure and provider eligibility support it. Do not integrate Paddle for teacher-led services without written approval from Paddle.

## Decision gates

- No prices are hard-coded in the UI; plan terms come from controlled plan records.
- No paid content can be accessed solely because a client sent a lesson ID.
- A successful browser redirect alone never grants access.
- A member can see renewal, cancellation, and club-inclusion terms before checkout.
- Moderation and support capacity are demonstrated before a public social feed is opened.
