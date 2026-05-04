import Link from 'next/link';

import { PortalShell } from '@/components/layout/PortalShell';

export default function SecurityPage() {
    return (
        <PortalShell
            title="security."
            eyebrow="§ portal threat model · honest"
            description="What this portal can and can't do. What OC sees and doesn't. Where the cryptographic gates are. How a portal compromise plays out."
        >
            <div className="space-y-8">
                <Section title="what this portal cannot do">
                    <ul className="text-foreground/90 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-primary">
                        <li>
                            <strong className="text-foreground">push updates</strong> to a running
                            guardian on its own. Updates require an operator-signed envelope; the
                            guardian only applies updates whose envelope verifies against the
                            registered operator pubkey.
                        </li>
                        <li>
                            <strong className="text-foreground">shut down</strong> a running
                            guardian. Same gate — operator signature required.
                        </li>
                        <li>
                            <strong className="text-foreground">sign on the operator&apos;s behalf</strong>{' '}
                            for any action: charter ratification, ceremony participation, payouts
                            claim, exit handoff. The operator&apos;s hardware key is the only key
                            that produces those signatures.
                        </li>
                        <li>
                            <strong className="text-foreground">hold infrastructure credentials</strong>{' '}
                            — cloud API keys, SSH keys, fedimintd database access. All of those
                            stay on the operator&apos;s hardware.
                        </li>
                        <li>
                            <strong className="text-foreground">prevent operator exit</strong> from
                            the program. Operators run{' '}
                            <code className="font-mono text-[11px]">oc-guardian portal forget</code>{' '}
                            (or just stop using the portal); their guardian keeps running.
                        </li>
                    </ul>
                </Section>

                <Section title="what this portal can do">
                    <ul className="text-foreground/90 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-primary">
                        <li>Render lifecycle UX: applications, dashboards, ceremony progress.</li>
                        <li>
                            <strong className="text-foreground">Request</strong> operator-signed
                            actions (the portal sends a request; the operator&apos;s hardware key
                            signs; the signed envelope is what actually applies).
                        </li>
                        <li>Mirror operator-published status payloads (signed by operator).</li>
                        <li>Coordinate ceremony message-passing between guardians (relay, not authority).</li>
                        <li>Surface federation-published payouts ledgers + alerts feeds.</li>
                    </ul>
                    <p className="text-muted-foreground mt-3 text-[12px] leading-relaxed">
                        The constraint is not &quot;no control plane.&quot; It&apos;s{' '}
                        <strong className="text-foreground">
                            who signs the authorization, not who clicks the button
                        </strong>
                        . The portal can offer rich UX for control-plane operations as long as the
                        signing step happens on the operator&apos;s hardware.
                    </p>
                </Section>

                <Section title="what OC sees">
                    <ul className="text-foreground/90 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-primary">
                        <li>your operator pubkey + identity application materials</li>
                        <li>your federation memberships (federations are public)</li>
                        <li>signed status payloads you publish</li>
                        <li>signed charters you ratify</li>
                        <li>audit log entries you choose to publish</li>
                    </ul>
                </Section>

                <Section title="what OC does NOT see">
                    <ul className="text-foreground/90 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-primary">
                        <li>your operator private key (it&apos;s in your hardware token)</li>
                        <li>your fedimintd config, key shares, database</li>
                        <li>your infrastructure credentials</li>
                        <li>unpublished audit log entries</li>
                        <li>anything about your guardian unless you publish it</li>
                    </ul>
                </Section>

                <Section title="what happens if the portal is compromised">
                    <p className="text-foreground/90 text-sm leading-relaxed">
                        Hostile portal operator can present requests, fake UI, lie about state.
                        They cannot produce operator signatures, so the guardian rejects every
                        action that lacks a valid signature. Operators detect compromise via the
                        signed audit log (Bitcoin-anchored via OC Stamp envelopes) and via the
                        kit&apos;s independent peer-to-peer view of federation state.
                    </p>
                    <p className="text-foreground/90 mt-3 text-sm leading-relaxed">
                        Recovery: operator runs{' '}
                        <code className="font-mono text-[11px]">oc-guardian bridge disable</code>{' '}
                        and the portal is fully out of the loop. Federation memberships are
                        unaffected — federations track operators by pubkey, not by portal account.
                    </p>
                </Section>

                <Section title="reporting vulnerabilities">
                    <p className="text-foreground/90 text-sm leading-relaxed">
                        Email{' '}
                        <a
                            href="mailto:security@ochk.io"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            security@ochk.io
                        </a>
                        . PGP key fingerprint at{' '}
                        <a
                            href="https://ochk.io/.well-known/security.txt"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            ochk.io/.well-known/security.txt
                        </a>
                        . We respond within 72 hours, fix high/critical within 30 days, publish
                        post-mortems with credit, and backport to the previous minor release line
                        for 90 days after a major bump.
                    </p>
                </Section>

                <Section title="see also">
                    <ul className="text-foreground/90 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-primary">
                        <li>
                            <a
                                href="https://github.com/orangecheck/oc-guardian-kit/blob/main/SECURITY.md"
                                className="text-primary decoration-dotted underline-offset-3 hover:underline"
                            >
                                oc-guardian-kit/SECURITY.md
                            </a>{' '}
                            — kit-side threat model
                        </li>
                        <li>
                            <Link
                                href="/docs/bypass"
                                className="text-primary decoration-dotted underline-offset-3 hover:underline"
                            >
                                /docs/bypass
                            </Link>{' '}
                            — every portal feature&apos;s kit-only equivalent
                        </li>
                        <li>
                            <a
                                href="https://github.com/orangecheck/oc-me-web/blob/main/NON_CUSTODIAL_AUDIT.md"
                                className="text-primary decoration-dotted underline-offset-3 hover:underline"
                            >
                                oc-me-web/NON_CUSTODIAL_AUDIT.md
                            </a>{' '}
                            — the consumer-side audit that explains why the program exists
                        </li>
                    </ul>
                </Section>
            </div>
        </PortalShell>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="max-w-3xl">
            <h2 className="font-display text-foreground text-xl font-bold tracking-tight">
                {title}
            </h2>
            <div className="mt-3">{children}</div>
        </section>
    );
}
