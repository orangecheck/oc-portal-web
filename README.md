# oc-portal-web

[`guardian.ochk.io`](https://guardian.ochk.io) — operator portal for the OC guardian operator program. Hosted convenience layer that covers the full lifecycle (recruitment → application → onboarding → federation matching → ceremony coordination → charter signing → ops dashboards → incident comms → payouts → exit).

Companion to [`oc-guardian-kit`](https://github.com/orangecheck/oc-guardian-kit). The kit is the operator's actual control surface; this portal is convenience.

## Architectural commitments

1. **Bypass parity.** Every feature on this portal has a documented kit-only equivalent. See [`/docs/bypass`](https://guardian.ochk.io/docs/bypass) (mirror of [`oc-guardian-kit/BYPASS.md`](https://github.com/orangecheck/oc-guardian-kit/blob/main/BYPASS.md)). A guardian operating purely via the kit is architecturally indistinguishable at the federation layer from one operating with the portal.

2. **Operator-signed authorization.** This portal cannot produce the operator's signature. Every action that would change guardian state is wrapped in an envelope, signed by the operator's hardware token (WebAuthn / FIDO2 / passkey / etc.), and only the signed envelope authorizes the action. The portal is rich; the operator's hardware is the gate.

3. **Open source from day one.** MIT. Reproducible build context (Vercel build SHA pinned, source SHA visible in the audit log). Operators can verify the deployed version matches audited source.

4. **Operator state export.** Operators can export everything the portal knows about them as a signed JSON dump. Sunset of the portal does not strand any operator's relationships, agreements, or federation memberships — federations track operators by pubkey, not by portal account.

## Stack

Standard OC family: Next.js 15.5.15, Pages Router, yarn 1.22.22, React 19.1.0, Tailwind 4, dark-by-default. Auth via the family `ochk.io` `oc_session` cookie (`@orangecheck/auth-client` + `@orangecheck/auth-core`). WebAuthn via [SimpleWebAuthn](https://simplewebauthn.dev) for operator-key signing flows.

## Repo layout

```
src/
├── pages/
│   ├── index.tsx           — public landing
│   ├── apply.tsx           — application page
│   ├── docs/bypass/        — bypass docs (mirror of oc-guardian-kit/BYPASS.md)
│   ├── federations/        — federation discovery
│   ├── me/                 — auth-gated operator dashboard
│   ├── security.tsx        — portal threat model
│   └── api/
│       ├── apply/          — signed application intake
│       ├── ceremony/       — signature-gated ceremony coordination
│       ├── charter/        — signed charter publish
│       └── command/        — operator-signed command routing
├── components/
│   ├── layout/PortalShell.tsx
│   └── portal/             — portal-specific UI primitives
├── styles/
└── lib/
```

## Local dev

```sh
yarn install
yarn dev
```

## Production

Deployed to Vercel. Subdomain `guardian.ochk.io` attached to the `oc-portal-web` project. Auth host is `ochk.io` (family pattern); session cookie is `Domain=.ochk.io` so this portal verifies the same identity as `me.ochk.io`, `fleet.ochk.io`, etc.

## License

MIT.
