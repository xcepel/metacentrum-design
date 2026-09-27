# @metacentrum/design-system

Shared design tokens and React components for MetaCentrum web properties.

## Structure

```
src/
├── tokens/
│   ├── tokens.json      # source token values (W3C design token format)
│   ├── build.js         # Style Dictionary config
│   └── generated/       # build output, git-ignored
├── components/          # Header, Nav, Footer, Button
│                        # (built on IBM Carbon: @carbon/react)
└── index.ts             # package entry
```

## Scripts

| Command                | What it does                               |
| ---------------------- | ------------------------------------------ |
| `npm run build:tokens` | Generate files in `src/tokens/generated/`  |
| `npm run build`        | Tokens + library build into `dist/`        |
| `npm run dev`          | Same, in watch mode                        |
| `npm run typecheck`    | Type-check without emitting                |
