# Repwise Product Specification

## Product summary

Repwise is a dark-mode-only, fully responsive personal-training marketplace built with Next.js 16.5.3, React 19, and Tailwind CSS.

Clients can discover trainers, search and filter by specialty, price, rating, and availability, purchase video-based programs, book private coaching, watch lessons, track completion, message trainers, join one-to-one video calls, and leave public reviews.

Trainers apply for approval, create profiles, publish programs, upload videos/PDFs/files, set coaching prices, configure recurring weekly or individual availability, manage clients, view progress, handle bookings, chat, reviews, and earnings placeholders.

## Core user experience

The client dashboard uses three primary tabs:

- Purchase Programs
- Upcoming Sessions
- My Library

Trainer profiles include a photo, name, bio, specialties, credentials, languages, pricing, availability, intro video, ratings, reviews, and offerings.

Bookings are confirmed immediately after successful payment. A platform-wide trainer-configured cancellation cutoff applies; cancelled sessions cannot be rescheduled. Purchased program access is indefinite.

Existing purchased program access remains when a trainer is suspended. Existing bookings are cancelled and new purchases are blocked.

## Roles and permissions

Authentication uses email and password. Users register as either clients or trainers. Trainers remain pending until admin approval.

Admin is an additional role, not a signup option. The first admin is seeded securely through deployment secrets. Only the original bootstrap admin can promote or demote other users as admins.

The admin dashboard supports trainer approval, user management, suspension, saved reports, content moderation, and purchase/booking visibility. Reports can target profiles, programs, reviews, and messages.

## Integrations and architecture

- **Supabase:** PostgreSQL database, authentication, row-level authorization, and real-time data.
- **Stream (GetStream):** Private one-to-one chat and video calls with reactions, replies, threads, attachments, and read status.
- **ImageKit:** Image, video, and file uploads, optimization, and playback support.
- **Sentry:** Error tracking and monitoring.
- **Vercel:** Hosting and deployment.

Payments remain provider-neutral. The application will model orders, payment states, provider transaction IDs, refunds, and webhook handling, but the real payment provider will be selected later. Production must not confirm purchases without verified payment.

## Public pages and SEO

The homepage, trainer directory, trainer profiles, and public program pages are indexable. Dashboards, purchases, messages, and calls remain private and unindexed.

## Notifications and content

Transactional email should cover account verification, password reset, trainer approval decisions, successful purchases, booking confirmations, cancellations, upcoming-session reminders, and new-message notifications. Stream handles real-time in-app messaging notifications.

Programs support videos, thumbnail images, PDFs, and downloadable files, with an initial 2 GB video limit.

Trainers can view clients connected through purchases or bookings and see basic lesson completion. Reviews are limited to one review per purchased program and one review per completed coaching session.

## Explicit v1 scope

The v1 scope is the core marketplace, programs, coaching, chat, private one-to-one calls, reviews, moderation, and dashboards.

The following are out of scope for v1: subscriptions, coupons, trainer payouts, group calls, call recording, screen sharing, native mobile apps, and advanced analytics.

## Assumptions

- Email delivery will use an adapter so a provider such as Resend can be connected later.
- Development may use a local mock payment-success path, but production requires a real payment provider.
- Current Chrome, Safari, Edge, and Firefox are supported on desktop, tablet, and mobile.
- A single platform-wide cancellation cutoff is used rather than a separate cutoff per trainer.
- Comprehensive automated testing covers authentication, permissions, purchases, bookings, cancellation, and content access.

## Open risks and unknowns

- The payment provider is undecided; its marketplace, refund, webhook, and payout capabilities may affect the final payment model.
- Stream's exact video-call configuration and usage pricing need verification during implementation.
- ImageKit upload limits and video-processing behavior need confirmation.
- The cancellation policy needs final refund wording because the provider is not selected yet.
- Trainer suspension cancels bookings immediately, so the product needs clear user messaging and an admin recovery policy.
- Email provider, domain setup, and deliverability configuration remain undecided.
- Legal requirements for trainer credentials, reviews, payments, privacy, and account deletion have not yet been specified.
