import Link from 'next/link';

import { PortalShell } from '@/components/layout/PortalShell';

export default function FederationsPage() {
    return (
        <PortalShell
            title="federations seeking guardians."
            eyebrow="§ federation discovery"
            description="Federations actively recruiting guardians for new seats or replacements. Read the charter, check the §1 properties, decide whether the operational profile fits. Join via the portal or via `oc-guardian federations join <slug>` — same result either way."
        >
            <div className="border-warning/40 bg-warning/5 mb-8 border p-4">
                <p className="text-foreground/90 text-sm leading-relaxed">
                    <strong className="text-warning">v0.1 status:</strong> the public federation
                    registry is being seeded as the federation conversation with{' '}
                    <a
                        href="https://fedimint.org"
                        className="text-primary decoration-dotted underline-offset-3 hover:underline"
                    >
                        fedimint.org
                    </a>{' '}
                    community matures. No federations are listed yet — when the first OC-affiliated
                    federation forms, it lands here and at{' '}
                    <code className="font-mono text-[11px]">
                        federations.ochk.io/api/v1/seats-open
                    </code>
                    . Operators with active applications will be notified directly.
                </p>
            </div>

            <section className="space-y-4">
                <h2 className="font-display text-foreground text-xl font-bold tracking-tight">
                    What you&apos;ll see here when federations are live
                </h2>
                <ul className="text-foreground/90 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-primary">
                    <li>
                        <strong className="text-foreground">Federation slug + name + jurisdiction profile.</strong>{' '}
                        Each federation declares the legal jurisdictions of its existing guardians; you
                        can see if your jurisdiction adds diversity.
                    </li>
                    <li>
                        <strong className="text-foreground">Charter hash + link to the canonical document.</strong>{' '}
                        Read before you sign. Verify the §1 properties (≥4 guardians, threshold &gt;
                        N/2, OC-not-a-guardian, exit clause).
                    </li>
                    <li>
                        <strong className="text-foreground">Open seats + recruitment criteria.</strong>{' '}
                        New federations forming have all seats open; mature federations may be
                        seeking a specific replacement (e.g. a guardian exiting to a new role).
                    </li>
                    <li>
                        <strong className="text-foreground">Time window for the next ceremony.</strong>{' '}
                        DKG ceremonies require all participating guardians online simultaneously;
                        the federation organizer publishes a window.
                    </li>
                    <li>
                        <strong className="text-foreground">Coordinator URL.</strong> Where the
                        ceremony actually happens. Portal-mediated relay is one option; direct peer
                        URLs are always an option.
                    </li>
                </ul>
            </section>

            <section className="mt-10 max-w-3xl">
                <div className="label-mono text-primary mb-2">§ kit-only equivalent</div>
                <pre className="bg-card text-foreground/90 overflow-x-auto rounded-sm border p-4 font-mono text-[11px] leading-relaxed">
                    {`# query the same registry without the portal:
oc-guardian federations list

# or HTTP directly:
curl -s https://federations.ochk.io/api/v1/seats-open | jq
`}
                </pre>
            </section>

            <div className="mt-12">
                <Link
                    href="/"
                    className="text-muted-foreground hover:text-foreground font-mono text-[11px] tracking-widest uppercase decoration-dotted underline-offset-4 hover:underline"
                >
                    ← back to overview
                </Link>
            </div>
        </PortalShell>
    );
}
