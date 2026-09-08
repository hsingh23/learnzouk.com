# ADR 001 — Vendor the react-youtube player component

- Date: 2024-12-06
- Commits: 3af304a (vendor), 28ba35a (React 19 PropTypes removal)
- Status: Accepted

## Context

The Performances page embeds YouTube videos. The npm `react-youtube` package
wraps the imperative `youtube-player` module in a class component. The project
was heading into a React 19 upgrade (which removes PropTypes support) and
wanted full control over the player lifecycle.

## Decision

Copy the react-youtube component source into
`src/components/Youtube.tsx` (a ~440-line class component over
`youtube-player`) and import it locally on PerformancesPage. Declare its
runtime dependencies (`youtube-player`, `fast-deep-equal`, `prop-types` —
the last only as a transitive type need, later removed from the component
itself) directly in `package.json`.

## Consequences

- Full control to patch the player for React 19 (PropTypes stripped) without
  waiting on upstream releases.
- Maintenance burden: upstream fixes must be applied by hand.
- The npm `react-youtube` package must not be re-added; `youtube-player`
  stays a real dependency.
