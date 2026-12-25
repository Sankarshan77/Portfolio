import { ArrowLeft } from 'lucide-react';
import { MagneticButton } from '../UI/MagneticButton';

export function NotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#07080A] px-6 text-center">
      <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">Error 404</span>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-[#F4F4F6] sm:text-7xl">
        Route not found
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#A1A6B3] sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8">
        <MagneticButton
          onClick={onGoHome}
          className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#07080A] transition-colors hover:bg-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </MagneticButton>
      </div>
    </main>
  );
}
