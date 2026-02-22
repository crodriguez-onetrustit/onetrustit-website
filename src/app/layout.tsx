import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'One Trust IT | Managed IT Services & Cybersecurity New Jersey',
    description: 'Enterprise-grade managed IT services and cybersecurity solutions for New Jersey businesses. 24/7 support, proactive monitoring, and reliable protection.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className="bg-slate-950 text-white antialiased">{children}</body>
        </html>
    );
}
