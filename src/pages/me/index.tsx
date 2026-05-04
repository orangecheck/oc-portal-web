'use client';

import Link from 'next/link';
import { useOcSession } from '@orangecheck/auth-client';

import { PortalShell } from '@/components/layout/PortalShell';

/**
 * /me — operator dashboard. Auth-gated against the family ochk.io
 * session cookie.
 *
 * v0.1 ships the empty/unauth states + the surface skeleton. The
 * lit-up dashboard (federation status, ceremony progress, alerts,
 * payouts) reads from operator-published signed payloads — the
 * portal mirrors; operators own the truth on their guardian.
 *
 * Design property: nothing on this page can change guardian state.
 * Every action button (when implemented) prepares a request, fires
 * the operator's WebAuthn credential, and routes the resulting
 * signed envelope. The portal never produces signing authority.
 */
export default function OperatorDashboardPage() {
    const session = useOcSession() as {
        status?: string;
        account?: { address?: string } | null;
    };
    const status = session?.status ?? 'loading';

    if (status === 'loading') {
        return (
            <PortalShell title="loading…" eyebrow="§ me · operator dashboard">
                <p className="text-muted-foreground/70 font-mono text-[11px] tracking-widest uppercase">
                    checking session…
                </p>
            </PortalShell>
        );
    }

    if (status !== 'authenticated') {
        return (
            <PortalShell
                title="sign in to continue."
                eyebrow="§ me · operator dashboard"
                description="The operator dashboard mirrors your guardian's published status, surfaces ceremonies you're part of, and shows accrued payouts. Auth uses the family ochk.io session cookie — same identity that signs into me.ochk.io / fleet.ochk.io / etc."
            >
                <div className="border-primary/40 bg-primary/5 max-w-xl border p-5">
                    <div className="label-mono text-primary mb-2">§ not signed in</div>
                    <p className="text-foreground/90 text-sm leading-relaxed">
                        <a
                            href="https://ochk.io/signin?return_to=https://guardian.ochk.io/me"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            sign in
                        </a>{' '}
                        with email-OTP or BIP-322. Once authenticated, you can register your
                        operator key with the OC operator registry and the portal will surface your
                        federations, ceremonies, alerts, and payouts.
                    </p>
                    <p className="text-muted-foreground/80 mt-3 text-[12px] leading-relaxed">
                        Don&apos;t want to use the portal? You don&apos;t have to. Run{' '}
                        <code className="text-foreground font-mono text-[11px]">
                            oc-guardian init
                        </code>{' '}
                        and follow{' '}
                        <Link
                            href="/docs/bypass"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            bypass docs
                        </Link>{' '}
                        — the kit handles every lifecycle stage without ever touching this site.
                    </p>
                </div>
            </PortalShell>
        );
    }

    return (
        <PortalShell
            title="operator dashboard."
            eyebrow="§ me · operator"
            description="A read view over signed status payloads your guardian publishes. No action on this page changes guardian state without your hardware-key signature."
        >
            <div className="grid gap-6 md:grid-cols-3">
                <Card label="operator key">
                    <p className="text-muted-foreground text-[11.5px] leading-relaxed">
                        Not yet registered. Run{' '}
                        <code className="text-foreground font-mono text-[11px]">
                            oc-guardian init
                        </code>{' '}
                        + then register your pubkey via{' '}
                        <code className="text-foreground font-mono text-[11px]">
                            oc-guardian register
                        </code>
                        . The portal cannot generate keys for you.
                    </p>
                </Card>
                <Card label="federations">
                    <p className="text-muted-foreground text-[11.5px] leading-relaxed">
                        No federation memberships yet. Once your application is accepted, browse{' '}
                        <Link
                            href="/federations"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            federations seeking guardians
                        </Link>
                        .
                    </p>
                </Card>
                <Card label="application status">
                    <p className="text-muted-foreground text-[11.5px] leading-relaxed">
                        No application on file under this identity. Submit at{' '}
                        <Link
                            href="/apply"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            /apply
                        </Link>{' '}
                        or via the email path documented at{' '}
                        <Link
                            href="/docs/bypass"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            /docs/bypass §01
                        </Link>
                        .
                    </p>
                </Card>
            </div>

            <section className="mt-12 max-w-3xl">
                <div className="label-mono text-primary mb-3">§ portal status</div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    The dashboard surfaces lit up sequentially as the kit + portal endpoints come
                    online. Tracking happens in public:{' '}
                    <a
                        href="https://github.com/orangecheck/oc-portal-web/issues"
                        className="text-primary decoration-dotted underline-offset-3 hover:underline"
                    >
                        oc-portal-web issues
                    </a>{' '}
                    + the design doc at{' '}
                    <code className="text-foreground/90 font-mono text-[11px]">
                        ~/Projects/ochk/GUARDIAN-PROGRAM-DESIGN.md
                    </code>
                    .
                </p>
            </section>
        </PortalShell>
    );
}

function Card({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <article className="border bg-card p-5">
            <div className="label-mono text-muted-foreground mb-3">§ {label}</div>
            {children}
        </article>
    );
}
