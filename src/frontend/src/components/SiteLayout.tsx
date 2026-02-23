import { Outlet } from '@tanstack/react-router';
import PrimaryNav from './PrimaryNav';
import { Heart } from 'lucide-react';

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PrimaryNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
            <p className="flex items-center gap-1.5">
              © 2026. Built with <Heart className="w-4 h-4 fill-[oklch(0.55_0.15_30)] text-[oklch(0.55_0.15_30)]" aria-label="love" /> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
