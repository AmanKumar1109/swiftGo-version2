import { useRef } from 'react';
import { HOW_IT_WORKS_STEPS } from '../../constants/landingData';
import { useScrollStagger } from '../../hooks/useScrollStagger';
import { Container } from '../common/Container';

export function HowItWorksSection() {
  const sectionRef = useRef(null);
  useScrollStagger(sectionRef, { stagger: 0.12, yOffset: 24 });

  return (
    <section ref={sectionRef} className="bg-[#FBF1D4] py-14 sm:py-16">
      <Container>
        <h2
          data-gsap="heading"
          className="text-[26px] font-extrabold tracking-tight text-[#111111] sm:text-[30px]"
        >
          Kaise kaam karta hai
        </h2>

        <div data-gsap="stagger-grid" className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} data-gsap="stagger-item">
              <p className="text-[38px] font-extrabold leading-none tracking-tight text-[#DF2B2B] sm:text-[42px]">
                {item.step}
              </p>
              <p className="mt-2 text-[15px] font-bold text-[#18120F]">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
