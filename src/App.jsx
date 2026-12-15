import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { useTheme } from './hooks/useTheme';
import { useScrollProgress } from './hooks/useScrollProgress';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';

const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteSkeletonFallback() {
  return (
    <div className="container" style={{ paddingBlock: '5rem' }} aria-busy="true" aria-label="Loading page">
      <div className="skeleton" style={{ height: '24px', width: '180px', marginBottom: '1.25rem' }} />
      <div className="skeleton" style={{ height: '56px', width: '70%', marginBottom: '1.5rem' }} />
      <div className="skeleton" style={{ height: '320px', width: '100%' }} />
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { progress, isScrolled, showBackToTop } = useScrollProgress();

  return (
    <BrowserRouter>
      <ToastProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ScrollProgress progress={progress} showBackToTop={showBackToTop} />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          isScrolled={isScrolled}
        />

        <main id="main-content" tabIndex={-1}>
          <ErrorBoundary>
            <Suspense fallback={<RouteSkeletonFallback />}>
              <Routes>
                <Route
                  path="/"
                  element={<Home theme={theme} onToggleTheme={toggleTheme} />}
                />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}
