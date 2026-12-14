import { Link, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError() as { statusText?: string; message?: string };
  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-6 text-center">
      <div className="max-w-lg">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center mx-auto mb-6">
          <span className="text-white text-2xl font-black">M</span>
        </div>
        <p className="text-sm uppercase tracking-[0.25em] text-[#a855f7] mb-3">WatchGrid</p>
        <h1 className="text-4xl font-black text-white font-['Outfit'] mb-3">Something went wrong</h1>
        <p className="text-[var(--muted-foreground)] mb-8">
          We couldn&apos;t load this page. Try returning home or refreshing the request.
        </p>
        {import.meta.env.DEV && error?.message && (
          <p className="text-xs text-red-300/80 mb-6 break-words">{error.statusText || error.message}</p>
        )}
        <div className="flex justify-center gap-3">
          <button onClick={() => window.location.reload()} className="px-5 py-3 rounded-xl border border-[var(--border)] text-white hover:border-[#7c3aed]/50">
            Try again
          </button>
          <Link to="/" className="px-5 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9]">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
