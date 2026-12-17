import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../constants/landingData';
import { BrandLogo } from '../common/BrandLogo';
import { Container } from '../common/Container';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-gsap="nav-item"]',
          { autoAlpha: 0, y: -12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          }
        );
      }, header);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <header ref={headerRef} className="w-full bg-[#FFC72C]">
      <Container className="flex h-[72px] items-center justify-between">
        <div className="flex items-center gap-10">
          <div data-gsap="nav-item">
            <BrandLogo />
          </div>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-gsap="nav-item"
                className="text-[13px] font-medium text-[#18120F]/90 transition-colors hover:text-[#DF2B2B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#download"
            data-gsap="nav-item"
            className="hidden rounded-full bg-[#DF2B2B] px-5 py-2 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#C82323] sm:inline-flex"
          >
            Download App
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#18120F] transition hover:bg-black/5 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div className="border-t border-black/10 bg-[#FFC72C] px-5 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-[#18120F] hover:bg-black/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex w-full justify-center rounded-full bg-[#DF2B2B] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Download App
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
