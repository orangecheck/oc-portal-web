import Link from 'next/link';

import { PortalShell } from '@/components/layout/PortalShell';

/**
 * /apply — public landing for the operator application.
 *
 * v0.1 ships the *informational* page: questionnaire surfaced inline,
 * download link to the canonical Markdown copy, kit-only bypass path
 * documented prominently. The interactive form (WebAuthn-signed
 * submission) lights up after the registry endpoints + acceptance
 * email pipeline are live.
 *
 * Bypass parity is preserved: every applicant who reads this page
 * can complete §A–§E in any text editor, run `oc-guardian apply
 * prepare`, and email the result. The portal is a UI; the email
 * channel is the same data over a different transport.
 */
export default function ApplyPage() {
    return (
        <PortalShell
            title="apply to the program."
            eyebrow="§ guardian operator application"
            description="The honest filter for prospective operators. Same questionnaire whether you submit via this page or by email; same vetting either way. Read the questions; sign with your hardware key; ship."
        >
            <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
                <article className="space-y-6">
                    <section>
                        <div className="label-mono text-primary mb-2">§ before you apply</div>
                        <ul className="text-foreground/90 space-y-2 text-sm leading-relaxed">
                            <li>
                                <span className="text-primary">→</span> Install + verify the kit:{' '}
                                <a
                                    href="https://github.com/orangecheck/oc-guardian-kit#install"
                                    className="text-primary decoration-dotted underline-offset-3 hover:underline"
                                >
                                    cosign + SLSA verification
                                </a>
                                .
                            </li>
                            <li>
                                <span className="text-primary">→</span> Run{' '}
                                <code className="text-foreground/90 font-mono text-[12px]">
                                    oc-guardian init --hsm yubikey
                                </code>{' '}
                                to generate your operator pubkey.
                            </li>
                            <li>
                                <span className="text-primary">→</span> Read{' '}
                                <a
                                    href="https://github.com/orangecheck/oc-guardian-kit/blob/main/SECURITY.md"
                                    className="text-primary decoration-dotted underline-offset-3 hover:underline"
                                >
                                    SECURITY.md
                                </a>{' '}
                                ·{' '}
                                <a
                                    href="https://github.com/orangecheck/oc-guardian-kit/blob/main/BYPASS.md"
                                    className="text-primary decoration-dotted underline-offset-3 hover:underline"
                                >
                                    BYPASS.md
                                </a>{' '}
                                ·{' '}
                                <a
                                    href="https://github.com/orangecheck/oc-guardian-kit/blob/main/CHARTER-FORMAT.md"
                                    className="text-primary decoration-dotted underline-offset-3 hover:underline"
                                >
                                    CHARTER-FORMAT.md
                                </a>
                                .
                            </li>
                        </ul>
                    </section>

                    <section>
                        <div className="label-mono text-primary mb-2">§ the questionnaire</div>
                        <p className="text-foreground/90 text-sm leading-relaxed">
                            Five sections: identity, operational readiness, custody posture, why you,
                            acknowledgements. The kit packages your answers + your operator pubkey
                            into a signed envelope; the portal renders the same fields over an
                            authenticated session.
                        </p>
                        <a
                            href="https://github.com/orangecheck/oc-guardian-kit/blob/main/docs/application-questionnaire.md"
                            className="text-primary mt-3 inline-block font-mono text-[11px] tracking-widest uppercase decoration-dotted underline-offset-3 hover:underline"
                        >
                            read the questionnaire ↗
                        </a>
                    </section>

                    <section className="border-warning/40 bg-warning/5 border p-5">
                        <div className="label-mono text-warning mb-2">
                            § interactive form · in build
                        </div>
                        <p className="text-foreground/90 text-sm leading-relaxed">
                            The portal-mediated WebAuthn-signed submission UI lights up alongside
                            the operator registry endpoints. Until then,{' '}
                            <strong>the email path is fully supported</strong> — see right pane.
                            We&apos;re shipping the bypass path first because it&apos;s the
                            architectural commitment.
                        </p>
                    </section>
                </article>

                <aside className="border-primary/40 bg-primary/5 space-y-4 border p-5">
                    <div className="label-mono text-primary">§ apply via email · works today</div>
                    <ol className="text-foreground/90 list-decimal space-y-2 pl-4 text-sm leading-relaxed marker:text-primary">
                        <li>
                            Fill out the{' '}
                            <a
                                href="https://github.com/orangecheck/oc-guardian-kit/blob/main/docs/application-questionnaire.md"
                                className="text-primary decoration-dotted underline-offset-3 hover:underline"
                            >
                                questionnaire
                            </a>{' '}
                            in any text editor.
                        </li>
                        <li>
                            Run:
                            <pre className="bg-card text-foreground/90 mt-1 overflow-x-auto rounded-sm border p-2 font-mono text-[10.5px]">
                                {`oc-guardian apply prepare \\
    --out application.json \\
    --questionnaire ./your-answers.md \\
    --hsm yubikey`}
                            </pre>
                        </li>
                        <li>
                            Email{' '}
                            <a
                                href="mailto:apply@ochk.io"
                                className="text-primary decoration-dotted underline-offset-3 hover:underline"
                            >
                                apply@ochk.io
                            </a>{' '}
                            with{' '}
                            <code className="font-mono text-[11px]">application.json</code>{' '}
                            attached. Subject:{' '}
                            <code className="font-mono text-[11px]">
                                OC Guardian Application — &lt;your handle&gt;
                            </code>
                            .
                        </li>
                        <li>
                            Review team responds within 14 days with a signed acceptance envelope you
                            verify with{' '}
                            <code className="font-mono text-[11px]">
                                oc-guardian apply verify-acceptance
                            </code>
                            .
                        </li>
                    </ol>
                    <p className="text-muted-foreground/80 text-[11px] leading-relaxed">
                        This is the kit-only bypass path. The eventual portal-mediated form
                        produces byte-for-byte identical envelopes; both paths route into the same
                        review queue.
                    </p>
                </aside>
            </div>

            <section className="mt-12">
                <div className="label-mono text-primary mb-3">§ what we look for</div>
                <ul className="text-foreground/90 grid gap-3 text-sm leading-relaxed md:grid-cols-2">
                    <li className="border bg-card p-4">
                        <strong className="text-foreground">+ articulated threat model.</strong>{' '}
                        operators who can describe what could go wrong on their watch — not
                        operators who hand-wave it.
                    </li>
                    <li className="border bg-card p-4">
                        <strong className="text-foreground">+ operational discipline.</strong>{' '}
                        monitoring, alerting, runbooks. doesn&apos;t need to be enterprise-grade;
                        does need to be specific.
                    </li>
                    <li className="border bg-card p-4">
                        <strong className="text-foreground">+ infrastructure independence.</strong>{' '}
                        running on hardware/jurisdictions distinct from other guardians in the
                        federations you&apos;ll join. shared single points of failure are
                        disqualifying.
                    </li>
                    <li className="border bg-card p-4">
                        <strong className="text-foreground">+ continuity plan.</strong> bus factor
                        documented. graceful exit anticipated.
                    </li>
                </ul>
            </section>

            <section className="mt-10 max-w-2xl">
                <div className="label-mono text-primary mb-3">§ what disqualifies</div>
                <ul className="text-foreground/90 list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-destructive">
                    <li>undisclosed conflicts of interest (especially OC affiliation)</li>
                    <li>shared infrastructure with other guardians of any federation you&apos;d join</li>
                    <li>inability or unwillingness to publish your legal entity in the charter</li>
                    <li>
                        operator key without hardware-token backing (we recommend YubiKey FIDO2 at
                        minimum; a passkey-backed credential is acceptable)
                    </li>
                </ul>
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
