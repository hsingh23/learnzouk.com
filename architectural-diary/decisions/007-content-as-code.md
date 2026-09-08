# ADR 007 — Content-as-code: hardcoded data arrays in components

- Date: 2024-12-06 → 2025-03-19
- Commits: fa79057 (MediaCarousel extraction), 68f8fb8 (TourSchedule), 28ba35a (instructor filter)
- Status: Accepted

## Context

Tour schedules, performance videos, and carousel media change a few times a
year and are managed by a developer-owner. A CMS or API would add
infrastructure, auth, and failure modes for marginal benefit.

## Decision

Model all site content as typed const arrays colocated with their UI:

- `TourSchedule.tsx` — `Event[]` (startDate/endDate, name, location,
  isLocation, link, instagramLink, instructor: 'nina'|'matheus'|'both').
  Upcoming/Past computed from the current date; per-event Google Calendar
  link built from the dates; instructor filter over the array.
- `PerformancesPage.tsx` — `{title, description, videoId}[]`.
- `HomePage.tsx` — carousel `media` items (`type: video|image|text`) passed
  into the reusable `MediaCarousel` (extracted from the page in fa79057).

## Consequences

- Content edits are code edits: typechecked, reviewable in git, zero runtime
  dependencies. The March 2025 date/instructor updates (28ba35a,
  eb3356f) were small diffs.
- Non-developers cannot update content.
- Past events age out only via the date computation, not deletion — history
  stays visible in the Past tab.
