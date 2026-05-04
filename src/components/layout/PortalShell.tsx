import Head from 'next/head';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface ShellProps {
    title: string;
    description?: string;
    eyebrow?: string;
    children: ReactNode;
}

export function PortalShell({ title, description, eyebrow, children }: ShellProps) {
    return (
        <>
            <Head>
                <title>{`${title} · OC Guardian Portal`}</title>
                {description && <meta name="description" content={description} />}
            </Head>
            <header className="border-border border-b">
                <div className="container flex h-14 items-center justify-between gap-6">
                    <Link
                        href="/"
                        className="font-display text-foreground text-base font-semibold tracking-tight"
                    >
                        guardian.ochk.io
                    </Link>
                    <nav className="text-muted-foreground flex items-center gap-6 font-mono text-[11px] tracking-widest uppercase">
                        <Link href="/apply" className="hover:text-foreground">
                            apply
                        </Link>
                        <Link href="/federations" className="hover:text-foreground">
                            federations
                        </Link>
                        <Link href="/docs/bypass" className="hover:text-foreground">
                            bypass
                        </Link>
                        <Link href="/me" className="hover:text-foreground">
                            me
                        </Link>
                    </nav>
                </div>
            </header>
            <main className="container py-12">
                {(eyebrow || description) && (
                    <header className="mb-10 max-w-3xl">
                        {eyebrow && <div className="label-mono text-primary mb-2">{eyebrow}</div>}
                        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                            {title}
                        </h1>
                        {description && (
                            <p className="text-muted-foreground mt-3 leading-relaxed">{description}</p>
                        )}
                    </header>
                )}
                {children}
            </main>
            <footer className="border-border mt-20 border-t">
                <div className="container text-muted-foreground/70 flex flex-wrap items-baseline justify-between gap-4 py-8 font-mono text-[10px] tracking-widest uppercase">
                    <div>
                        guardian.ochk.io · operator portal · convenience layer over{' '}
                        <a
                            href="https://github.com/orangecheck/oc-guardian-kit"
                            className="text-primary decoration-dotted underline-offset-3 hover:underline"
                        >
                            oc-guardian-kit
                        </a>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/docs/bypass" className="hover:text-foreground">
                            bypass docs
                        </Link>
                        <Link href="/security" className="hover:text-foreground">
                            security
                        </Link>
                        <a
                            href="https://github.com/orangecheck/oc-portal-web"
                            className="hover:text-foreground"
                        >
                            source ↗
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
}
