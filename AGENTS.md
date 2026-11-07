# Project instructions

- Preserve the existing visual design and interactions unless explicitly asked to change them.
- Portfolio content originates from `~/dev/web/uweschwarz-eu/src/content/content.ts`. Refresh it only when requested; leave the source project unchanged.
- Keep npm dependencies on `latest`, including major versions; preserve deployment-time updates and the one-day release delay.
- The Worker is configured in `cloudflare.config.ts`; Wrangler build settings (custom build, watch dirs, assets directory, dev IP) live in `wrangler.config.ts`. Use the `cf` CLI through the package scripts, not `wrangler` directly.
- Do not declare `vite` in `package.json`: `cf` would detect it as the framework and bypass the Wrangler build. Vitest installs it as a peer dependency.
