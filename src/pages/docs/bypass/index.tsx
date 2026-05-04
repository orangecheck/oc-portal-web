import Link from 'next/link';

import { PortalShell } from '@/components/layout/PortalShell';

/**
 * /docs/bypass — public mirror of oc-guardian-kit/BYPASS.md.
 *
 * The bypass docs are a first-class architectural artifact. Every
 * portal feature has a documented kit-only equivalent; this page is
 * the portal-side rendering of that mapping. Operators who land here
 * find every reason they have to use the portal also has a "you
 * don't have to" alternative.
 *
 * The canonical source is BYPASS.md in the kit's repo. This page
 * mirrors the table; for full per-stage instructions, link out to
 * the kit's repo.
 */
export default function BypassDocsPage() {
    return (
        <PortalShell
            title="bypass docs."
            eyebrow="§ kit-only equivalents · every portal feature"
            description="A portal feature is not done until its kit-only bypass path is documented and verified working. This page is the portal-side mirror of oc-guardian-kit/BYPASS.md. Architectural commitment: a guardian operating purely via the kit is indistinguishable at the federation layer from one operating with the portal."
        >
            <div className="border-warning/40 bg-warning/5 mb-8 border p-4">
                <p className="text-foreground/90 text-sm leading-relaxed">
                    <strong className="text-warning">If you&apos;re reading this</strong> because
                    something on the portal failed, broke, or you don&apos;t want to depend on it
                    — every cell in the table below points to the kit-only command that does the
                    same thing without the portal being online. Pick a row, run the command, ship.
                </p>
            </div>

            <table className="border-border w-full border text-left">
                <thead className="bg-card text-muted-foreground font-mono text-[10px] tracking-widest uppercase">
                    <tr>
                        <th className="border-border border-b p-3">#</th>
                        <th className="border-border border-b p-3">stage</th>
                        <th className="border-border border-b p-3">portal path</th>
                        <th className="border-border border-b p-3">kit-only equivalent</th>
                    </tr>
                </thead>
                <tbody className="text-foreground/90 font-mono text-[11px]">
                    {ROWS.map((r) => (
                        <tr key={r.n} className="border-border border-b hover:bg-card/60">
                            <td className="text-muted-foreground/70 p-3 align-top">{r.n}</td>
                            <td className="text-foreground p-3 align-top">{r.stage}</td>
                            <td className="text-muted-foreground p-3 align-top text-[10.5px]">
                                {r.portal}
                            </td>
                            <td className="p-3 align-top text-[10.5px]">
                                <code className="text-primary">{r.kit}</code>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <section className="mt-10 max-w-3xl">
                <div className="label-mono text-primary mb-2">§ how we keep parity</div>
                <p className="text-foreground/90 leading-relaxed">
                    Every release runs a bypass test suite that exercises the kit-only path for each
                    row above against a live test federation. The tests assert that the resulting
                    envelopes, signatures, and on-the-wire protocol output are byte-for-byte
                    identical to what the portal-mediated path produces. A release is blocked if
                    any bypass test fails.
                </p>
                <p className="text-foreground/90 mt-3 leading-relaxed">
                    The PR template enforces the docs-side: any PR that touches a portal feature
                    must update BYPASS.md in the same change. Review gate: bypass parity is a
                    tested, enforced, first-class architectural property.
                </p>
                <a
                    href="https://github.com/orangecheck/oc-guardian-kit/blob/main/BYPASS.md"
                    className="text-primary mt-4 inline-block font-mono text-[11px] tracking-widest uppercase decoration-dotted underline-offset-3 hover:underline"
                >
                    canonical BYPASS.md ↗
                </a>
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

const ROWS: { n: string; stage: string; portal: string; kit: string }[] = [
    { n: '01', stage: 'apply', portal: '/apply form', kit: 'oc-guardian apply prepare → email apply@ochk.io' },
    { n: '02', stage: 'onboard', portal: 'WebAuthn key registration', kit: 'oc-guardian init --hsm yubikey' },
    { n: '03', stage: 'discover', portal: '/federations', kit: 'oc-guardian federations list' },
    { n: '04', stage: 'join', portal: 'portal "join" button', kit: 'oc-guardian federations join <slug>' },
    { n: '05', stage: 'ceremony', portal: 'portal-mediated DKG relay', kit: 'oc-guardian ceremony start --peers <urls>' },
    { n: '06', stage: 'charter', portal: 'in-portal WebAuthn signing', kit: 'oc-guardian charter sign --file charter.md --hsm yubikey' },
    { n: '07', stage: 'run', portal: 'portal install instructions', kit: 'oc-guardian fedimintd run --config /etc/oc-guardian/config.toml' },
    { n: '08', stage: 'status', portal: '/me dashboard', kit: 'oc-guardian status' },
    { n: '09', stage: 'alerts in', portal: '/me alerts feed', kit: 'oc-guardian alerts subscribe <federation>' },
    { n: '10', stage: 'alerts out', portal: 'portal "post update"', kit: 'oc-guardian alerts post --severity warn ...' },
    { n: '11', stage: 'payouts', portal: '/me payouts view', kit: 'oc-guardian payouts list / claim' },
    { n: '12', stage: 'exit', portal: 'portal exit-handoff coordinator', kit: 'oc-guardian exit-handoff <replacement-pubkey>' },
    { n: '13', stage: 'forget', portal: 'portal "delete account"', kit: 'oc-guardian bridge disable + ignore the portal forever' },
];
