import { ArrowUp } from 'lucide-react';

export function ScrollProgress({ progress, showBackToTop }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress__bar"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="back-to-top"
          aria-label="Back to top"
        >
          <ArrowUp size={15} aria-hidden="true" />
          <span>TOP · {Math.round(progress)}%</span>
        </button>
      )}
    </>
  );
}
