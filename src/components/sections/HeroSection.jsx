import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';
import { HERO_TRUST_BADGES } from '../../constants/landingData';
import { Container } from '../common/Container';
import { AppStoreButton, GooglePlayButton } from '../common/StoreButtons';
import { PhoneMockup } from './PhoneMockup';

export function HeroSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } });

        tl.fromTo(
          '[data-gsap="hero-stagger"]',
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.09,
            clearProps: 'transform',
          }
        )
          .fromTo(
            '[data-gsap="hero-pill"]',
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.07,
              clearProps: 'transform',
            },
            '-=0.45'
          )
          .fromTo(
            '[data-gsap="hero-phone"]',
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              clearProps: 'transform',
            },
            0.15
          )
          .fromTo(
            '[data-gsap="hero-badge"]',
            { autoAlpha: 0, scale: 0.75 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.55,
              ease: 'back.out(1.6)',
              clearProps: 'scale',
            },
            '-=0.4'
          );

        gsap.to('[data-gsap="hero-badge"]', {
          y: -6,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.95,
          force3D: true,
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-[#FFC72C] pt-6 sm:pt-10">
      <Container className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column */}
        <div className="pb-10 lg:col-span-7 lg:pb-14">
          <h1
            data-gsap="hero-stagger"
            className="text-[48px] font-extrabold leading-[1.02] tracking-tight text-[#111111] sm:text-[62px]"
          >
            SwiftGo
          </h1>

          <p
            data-gsap="hero-stagger"
            className="mt-3 text-[24px] font-extrabold leading-[1.2] tracking-tight text-[#111111] sm:text-[31px]"
          >
            Food, Dine-In &amp; Courier —{' '}
            <span className="text-[#DF2B2B]">
              ek hi
              <br className="hidden sm:inline" /> app mein
            </span>
          </p>

          <p
            data-gsap="hero-stagger"
            className="mt-4 max-w-[460px] text-[15px] leading-[1.55] text-[#3A2E14]"
          >
            Ghar baithe khana mangaye, table book karke 20% tak bachaiye, aur
            parcel shahar mein kahin bhi bhejiye.
          </p>

          <div
            data-gsap="hero-stagger"
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <GooglePlayButton />
            <AppStoreButton />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {HERO_TRUST_BADGES.map((badge) => (
              <span
                key={badge}
                data-gsap="hero-pill"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7] px-3.5 py-1.5 text-[11px] font-semibold text-[#18120F] shadow-2xs"
              >
                <Check className="h-3.5 w-3.5 text-[#18120F]" strokeWidth={2.5} />
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right column - Phone mockup flush to bottom */}
        <div
          data-gsap="hero-phone"
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <PhoneMockup />
        </div>
      </Container>
    </section>
  );
}
