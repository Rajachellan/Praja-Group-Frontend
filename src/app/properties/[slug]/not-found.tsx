import Link from 'next/link';
import { ArrowLeft, Building2, Home } from 'lucide-react';

export default function PropertyNotFound() {
  return (
    <div className="min-h-[70vh] bg-[#F7F7F5] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full bg-white border border-stone-200 rounded-xl p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-lg bg-stone-100 text-[#166534] flex items-center justify-center mx-auto">
          <Building2 className="w-7 h-7" />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-[#F37924]">
          404 • Property Not Found
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair">
          We Couldn&apos;t Find That Property
        </h1>

        <p className="text-sm text-stone-600 leading-relaxed">
          The property listing you are looking for may have been moved, sold
          out, or the URL may be incorrect.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/properties/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#166534] hover:bg-[#0F2D24] text-white text-xs font-semibold tracking-wide transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse All Properties
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-stone-50 text-slate-800 border border-stone-300 text-xs font-semibold tracking-wide transition-colors"
          >
            <Home className="w-4 h-4" />
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
