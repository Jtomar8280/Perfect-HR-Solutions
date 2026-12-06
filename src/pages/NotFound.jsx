import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-brand-navy">404 — Page Not Found</h1>
      <p className="mt-2 text-slate-600">The requested route does not exist.</p>
      <Link
        to="/"
        className="mt-4 inline-block rounded-lg bg-brand-navy px-4 py-2 text-sm font-medium text-white"
      >
        Back to Home
      </Link>
    </section>
  );
}
