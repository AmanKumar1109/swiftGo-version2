import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { RESTAURANT_PARTNER, RIDER_PARTNER } from '../../constants/landingData';
import { useScrollStagger } from '../../hooks/useScrollStagger';
import { Container } from '../common/Container';

export function PartnerRiderSection() {
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const sectionRef = useRef(null);
  useScrollStagger(sectionRef, { stagger: 0.16, yOffset: 32 });

  return (
    <section ref={sectionRef} id="restaurants" className="bg-white py-16 sm:py-20">
      <Container>
        <div data-gsap="stagger-grid" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* For Restaurants Card */}
          <div
            data-gsap="stagger-item"
            className="flex flex-col justify-between rounded-[24px] bg-[#DF2B2B] p-8 text-white shadow-sm sm:p-9"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">
                {RESTAURANT_PARTNER.eyebrow}
              </p>

              <h2 className="mt-2 text-[28px] font-extrabold leading-[1.15] tracking-tight sm:text-[32px]">
                Zero commission. Sirf
                <br />
                ₹999/month
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-3.5">
                {RESTAURANT_PARTNER.plans.map((plan) => {
                  const isActive = selectedPlan === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`rounded-xl px-4 py-3.5 text-left transition ${
                        isActive
                          ? 'bg-white text-[#18120F] shadow-sm'
                          : 'bg-white/15 text-white hover:bg-white/20'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-medium ${
                          isActive ? 'text-[#8C8278]' : 'text-white/80'
                        }`}
                      >
                        {plan.label}
                      </span>
                      <span className="mt-1 block text-[17px] font-extrabold tracking-tight">
                        {plan.price}{' '}
                        <span
                          className={`text-[10px] font-medium ${
                            isActive ? 'text-[#8C8278]' : 'text-white/75'
                          }`}
                        >
                          {plan.tax}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <ul className="mt-6 space-y-2.5">
                {RESTAURANT_PARTNER.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-[13px] font-medium text-white/95">
                    <Check className="h-4 w-4 shrink-0 text-white" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <a
                href="#download"
                className="inline-flex rounded-full bg-[#FFC72C] px-6 py-2.5 text-[13px] font-bold text-[#18120F] shadow-xs transition hover:bg-[#f2bb20]"
              >
                {RESTAURANT_PARTNER.ctaText}
              </a>
            </div>
          </div>

          {/* For Riders Card */}
          <div
            id="riders"
            data-gsap="stagger-item"
            className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-[#18120F] text-white shadow-sm sm:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-8 sm:col-span-7 sm:p-9">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
                  {RIDER_PARTNER.eyebrow}
                </p>

                <h2 className="mt-2 text-[28px] font-extrabold leading-[1.15] tracking-tight sm:text-[32px]">
                  <span className="text-[#FFC72C]">
                    {RIDER_PARTNER.highlightPrice}
                  </span>
                  <br />
                  {RIDER_PARTNER.headlineSuffix}
                </h2>

                <ul className="mt-6 space-y-2.5">
                  {RIDER_PARTNER.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[13px] font-medium text-white/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-white/75"
                        strokeWidth={2.5}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <a
                  href="#download"
                  className="inline-flex rounded-full bg-[#DF2B2B] px-6 py-2.5 text-[13px] font-bold text-white shadow-xs transition hover:bg-[#C82323]"
                >
                  {RIDER_PARTNER.ctaText}
                </a>
              </div>
            </div>

            <div className="h-[220px] w-full sm:col-span-5 sm:h-full">
              <img
                src={RIDER_PARTNER.image}
                alt={RIDER_PARTNER.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
