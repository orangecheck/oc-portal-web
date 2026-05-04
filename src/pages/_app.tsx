import type { AppProps } from 'next/app';
import { ThemeProvider } from 'next-themes';
import { OcSessionProvider } from '@orangecheck/auth-client';
import { Toaster } from 'sonner';

import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
    return (
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
            <OcSessionProvider>
                <Component {...pageProps} />
                <Toaster position="bottom-right" theme="dark" />
            </OcSessionProvider>
        </ThemeProvider>
    );
}
