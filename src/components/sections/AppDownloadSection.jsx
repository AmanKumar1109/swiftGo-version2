import { useRef } from 'react';
import { APP_DOWNLOAD_CARDS } from '../../constants/landingData';
import { useScrollStagger } from '../../hooks/useScrollStagger';
import { Container } from '../common/Container';
import { QrCode } from '../common/QrCode';
import { AppStoreButton, GooglePlayButton } from '../common/StoreButtons';

export function AppDownloadSection() {
  const sectionRef = useRef(null);
  useScrollStagger(sectionRef, { stagger: 0.14 });

  return (
    <section ref={sectionRef} id="download" className="bg-[#FFC72C] py-14 sm:py-16">
      <Container>
        <h2
          data-gsap="heading"
          className="text-[26px] font-extrabold tracking-tight text-[#111111] sm:text-[30px]"
        >
          Apna app download kijiye
        </h2>

        <div data-gsap="stagger-grid" className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {APP_DOWNLOAD_CARDS.map((card) => (
            <div
              key={card.id}
              data-gsap="stagger-item"
              className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold text-[#DF2B2B]">
                  {card.role}
                </p>
                <h3 className="mt-0.5 text-[17px] font-extrabold tracking-tight text-[#111111]">
                  {card.appName}
                </h3>

                <div className="mt-3.5 flex flex-col gap-2">
                  <GooglePlayButton variant="compact" />
                  <AppStoreButton variant="compact" />
                </div>
              </div>

              <QrCode label={card.appName} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
