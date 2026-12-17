import { useRef } from 'react';
import { SERVICES_LIST } from '../../constants/landingData';
import { useScrollStagger } from '../../hooks/useScrollStagger';
import { Container } from '../common/Container';

export function ServicesSection() {
  const sectionRef = useRef(null);
  useScrollStagger(sectionRef, { stagger: 0.14 });

  return (
    <section ref={sectionRef} id="services" className="bg-white py-16 sm:py-20">
      <Container>
        <p
          data-gsap="heading"
          className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DF2B2B]"
        >
          SERVICES
        </p>
        <h2
          data-gsap="heading"
          className="mt-1.5 text-[28px] font-extrabold tracking-tight text-[#111111] sm:text-[32px]"
        >
          Teen zarooratein, ek SwiftGo
        </h2>

        <div data-gsap="stagger-grid" className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              data-gsap="stagger-item"
              className="flex flex-col overflow-hidden rounded-2xl border border-[#EFECE6] bg-white shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="h-[185px] w-full overflow-hidden bg-[#F7F2E3]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[18px] font-extrabold tracking-tight text-[#111111]">
                  {service.title}
                  {service.highlight && (
                    <span className="text-[#DF2B2B]">{service.highlight}</span>
                  )}
                </h3>

                <p className="mt-2 text-[13px] leading-[1.6] text-[#5C534A]">
                  {service.description}
                </p>

                {service.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F7F2E3] px-3 py-1 text-[11px] font-semibold text-[#18120F]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
