import Link from 'next/link';

import { PortalShell } from '@/components/layout/PortalShell';

export default function HomePage() {
    return (
        <PortalShell
            title="be a guardian."
            eyebrow="§ oc guardian operator program"
            description="OrangeCheck the company never custodies funds, never operates guardians, never holds the surfaces that determine federation behavior. That commitment scales because guardians do — independent operators running fedimintd on infrastructure they control, threshold-signing for federations that back consumer wallets at me.ochk.io. This is the program that recruits, onboards, and supports them."
        >
            <div className="grid gap-6 md:grid-cols-2">
                <Pane
                    eyebrow="§ for operators · the kit"
                    title="oc-guardian-kit"
                    body="Self-serve provisioning + operations toolkit you run under your own credentials on your own infrastructure. CLI-first. Composes with fedimintd. Open source MIT, reproducible builds, signed releases. Works end-to-end without ever touching this portal."
                    cta={{ label: 'install + verify', href: 'https://github.com/orangecheck/oc-guardian-kit#install' }}
                    secondary={{ label: 'bypass docs', href: '/docs/bypass' }}
                />
                <Pane
                    eyebrow="§ for operators · the portal"
                    title="this site"
                    body="Hosted convenience layer covering recruitment → application → onboarding → federation matching → ceremony coordination → charter signing → ops dashboards → incident comms → payouts → exit. Every action authorized by your hardware key. The portal cannot push, sign, or shut down — only your hardware can."
                    cta={{ label: 'apply to the program', href: '/apply' }}
                    secondary={{ label: 'open dashboard', href: '/me' }}
                />
            </div>

            <section className="mt-16">
                <div className="label-mono text-primary mb-4">§ the architectural property</div>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    bypass parity + operator-signed authorization · both load-bearing.
                </h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <article className="border bg-card p-5">
                        <div className="label-mono text-muted-foreground mb-2">§ bypass parity</div>
                        <p className="text-foreground/90 text-sm leading-relaxed">
                            Every portal feature has a documented kit-only equivalent. Guardian
                            provisioning, ceremony coordination, charter signing, status reporting,
                            payouts, exit handoff — all work without ever loading the portal. A
                            guardian operating purely via the kit is architecturally indistinguishable
                            from one operating with the portal at the federation layer.
                        </p>
                        <Link
                            href="/docs/bypass"
                            className="text-primary mt-3 inline-block font-mono text-[11px] tracking-widest uppercase decoration-dotted underline-offset-3 hover:underline"
                        >
                            bypass docs ↗
                        </Link>
                    </article>
                    <article className="border bg-card p-5">
                        <div className="label-mono text-muted-foreground mb-2">
                            § operator-signed authorization
                        </div>
                        <p className="text-foreground/90 text-sm leading-relaxed">
                            Every portal-mediated action carries a signature produced by operator-held
                            cryptographic material the portal cannot reach. Hardware token (YubiKey,
                            Ledger, OS passkey, etc.) signs; guardian verifies; only then acts. Portal
                            compromise produces signed-by-attacker requests, which the guardian
                            rejects. The portal is rich, the operator&apos;s key is the gate.
                        </p>
                        <Link
                            href="/security"
                            className="text-primary mt-3 inline-block font-mono text-[11px] tracking-widest uppercase decoration-dotted underline-offset-3 hover:underline"
                        >
                            security · threat model ↗
                        </Link>
                    </article>
                </div>
            </section>

            <section className="mt-16">
                <div className="label-mono text-primary mb-4">§ lifecycle the program covers</div>
                <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {LIFECYCLE.map((stage) => (
                        <li key={stage.n} className="border bg-card p-4">
                            <div className="text-muted-foreground/70 font-mono text-[10px] tracking-widest uppercase">
                                {stage.n}
                            </div>
                            <div className="font-display text-foreground mt-1 text-sm font-bold">
                                {stage.title}
                            </div>
                            <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                                {stage.body}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mt-16 max-w-3xl">
                <div className="label-mono text-primary mb-3">§ status</div>
                <p className="text-foreground/90 leading-relaxed">
                    The program is in active build. v0.1.0 of the kit is published; this portal is
                    scaffolded against the same lifecycle. v1 launch (live applications + first
                    OC-affiliated federation) is the target as the federation conversation with
                    fedimint.org community concludes (tracked at{' '}
                    <a
                        href="https://github.com/orangecheck/oc-me-web/blob/main/FEDERATION-DEPLOYMENT.md"
                        className="text-primary decoration-dotted underline-offset-3 hover:underline"
                    >
                        FEDERATION-DEPLOYMENT.md
                    </a>
                    ).
                </p>
            </section>
        </PortalShell>
    );
}

const LIFECYCLE = [
    { n: '01', title: 'recruitment', body: 'public marketing + application form. honest filter — operators who can articulate threat models, not just hand-wave them.' },
    { n: '02', title: 'vetting', body: 'structured review: entity verification, jurisdictional disclosure, technical readiness check, references.' },
    { n: '03', title: 'onboarding', body: 'oc-guardian init walks WebAuthn / hardware-key registration. operator pubkey lands in the registry.' },
    { n: '04', title: 'federation matching', body: 'opt-in matching against federations seeking guardians. operator picks; federation organizers approve.' },
    { n: '05', title: 'ceremony', body: 'DKG ceremony coordination. portal-mediated relay or direct peer URLs — same cryptography either way.' },
    { n: '06', title: 'charter signing', body: 'render the charter, hash, request hardware-key signature, broadcast acceptance.' },
    { n: '07', title: 'day-to-day ops', body: 'dashboard mirrors guardian-published status. incident alerts. peer health. nothing pushes; everything observes.' },
    { n: '08', title: 'incident comms', body: 'operator-signed incident updates with cryptographic message-authorship. nostr-republished or portal-mirrored.' },
    { n: '09', title: 'payouts', body: 'accrued payouts surfaced; claim flow signs locally. federation pays your address; OC mediates none of it.' },
    { n: '10', title: 'graceful exit', body: 'exit-handoff to a replacement guardian. signed by you, ratified by remaining guardians. federation continuity preserved.' },
];

function Pane({
    eyebrow,
    title,
    body,
    cta,
    secondary,
}: {
    eyebrow: string;
    title: string;
    body: string;
    cta: { label: string; href: string };
    secondary?: { label: string; href: string };
}) {
    return (
        <article className="border-primary/40 bg-primary/5 border p-6">
            <div className="label-mono text-primary mb-2">{eyebrow}</div>
            <h3 className="font-display text-xl font-bold tracking-tight">{title}</h3>
            <p className="text-foreground/90 mt-3 text-sm leading-relaxed">{body}</p>
            <div className="mt-5 flex flex-wrap gap-3">
                <Link
                    href={cta.href}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-5 font-mono text-[11px] font-semibold tracking-widest uppercase"
                >
                    {cta.label} →
                </Link>
                {secondary && (
                    <Link
                        href={secondary.href}
                        className="border-input hover:bg-accent inline-flex h-10 items-center justify-center rounded-md border bg-background px-5 font-mono text-[11px] font-semibold tracking-widest uppercase"
                    >
                        {secondary.label}
                    </Link>
                )}
            </div>
        </article>
    );
}
