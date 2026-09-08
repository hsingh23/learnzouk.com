# ADR 004 — Adopt React 19, the `motion` library, and React Compiler

- Date: 2024-12-07
- Commits: 8bd2d7c (React 19 + Motion), a58cb55 (React Compiler)
- Status: Accepted

## Context

The site uses animation everywhere (hero, cards, carousel, page entrances).
In December 2024 React 19 had just shipped; framer-motion's React 19 story
was the rebranded `motion` package (then in v12 alpha), and the React
Compiler beta promised automatic memoization.

## Decision

- Bump `react`/`react-dom` to ^19.0.0.
- Drop `framer-motion` **and** legacy `react-motion`; standardize on
  `motion@12` with imports from `motion/react`. Rewrite the old render-prop
  spring patterns as declarative `initial`/`animate`/`whileInView` props.
  Use `motion.create(Card)` for component wrapping.
- Enable `babel-plugin-react-compiler` in `@vitejs/plugin-react`'s Babel
  config and add `eslint-plugin-react-compiler` with its rule as **error**.
- Commit the pasted upgrade reference as `.rules.md` (historical document).

## Consequences

- One animation API across all pages; better runtime performance from
  compiled components.
- Alpha/beta deps (`motion@12.0.0-alpha.2`, `babel-plugin-react-compiler`
  beta) pin the project to bleeding-edge versions of their era.
- The compiler's Rules-of-React enforcement constrains how new components
  may be written (no render-phase mutation, etc.).
