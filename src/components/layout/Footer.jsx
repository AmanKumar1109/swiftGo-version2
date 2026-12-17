import { useRef } from 'react';
import { CONTACT_INFO, FOOTER_LINKS } from '../../constants/landingData';
import { useScrollStagger } from '../../hooks/useScrollStagger';
import { BrandLogo } from '../common/BrandLogo';
import { Container } from '../common/Container';

export function Footer() {
  const footerRef = useRef(null);
  useScrollStagger(footerRef, { stagger: 0.1, yOffset: 16, gridStart: 'top 95%' });

  return (
    <footer ref={footerRef} className="border-t border-[#EFECE6] bg-white py-6">
      <Container data-gsap="stagger-grid" className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div data-gsap="stagger-item" className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <BrandLogo size="sm" />
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-[#5C534A] transition hover:text-[#18120F]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div data-gsap="stagger-item" className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C534A]">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="transition hover:text-[#18120F]"
            >
              {CONTACT_INFO.email}
            </a>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="transition hover:text-[#18120F]"
            >
              {CONTACT_INFO.phone}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <SocialButton label="Instagram">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </SocialButton>
            <SocialButton label="Facebook">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </SocialButton>
            <SocialButton label="X">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </SocialButton>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function SocialButton({ label, children }) {
  return (
    <a
      href="#social"
      aria-label={label}
      className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#F7F2E3] text-[#18120F] transition hover:bg-[#FFC72C]"
    >
      {children}
    </a>
  );
}
