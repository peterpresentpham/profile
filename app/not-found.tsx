import Link from 'next/link';
import { Shell } from 'src/views/portfolio/parts';

export const metadata = { title: 'Not found — Peter Present' };

export default function NotFound() {
  return (
    <Shell>
      <p className="text-pf-accent font-mono text-sm">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">This page does not exist.</h1>
      <p className="text-pf-muted mt-4">
        It may have moved when the site became a portfolio. The interactive room now lives at{' '}
        <Link href="/legacy" className="text-pf-accent hover:underline">
          /legacy
        </Link>
        .
      </p>
      <p className="mt-8 font-mono text-sm">
        <Link href="/" className="text-pf-accent hover:underline">
          ← Back to the portfolio
        </Link>
      </p>
    </Shell>
  );
}
