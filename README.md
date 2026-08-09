# @vimukthikothalawala/common

Shared Drizzle table definitions for the `common` Postgres schema in the
multi-tenet-sso Supabase project — base/general tables every subsystem may
need to reference (alongside Supabase's own `auth` schema), starting with
`user_certificates`.

## No build step

Ships raw TypeScript from `schema.ts`. Consuming apps add
`"@vimukthikothalawala/common"` to `transpilePackages` in `next.config.ts` so
Next.js compiles it directly — nothing to `npm run build` or publish here.

## No npm registry

Installed as a git dependency:

```json
"@vimukthikothalawala/common": "git+https://github.com/VimukthiKothalawala/multi-tenet-sso-common.git#main"
```

Push a commit here, then `npm install` (or `npm update @vimukthikothalawala/common`)
in the consuming app to pick it up.

## Migrations

This package owns migrations for the `common` schema exclusively:

```bash
cp .env.example .env   # fill in DATABASE_URL — same Supabase Postgres project
npm install
npm run db:generate
npm run db:push
```

Never add `"common"` to another app's `drizzle.config.ts` `schemaFilter` —
that would make two projects fight over who migrates the same tables.
