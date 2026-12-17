import { useState } from 'react';
import { PHONE_MOCKUP_DATA } from '../../constants/landingData';

export function PhoneMockup() {
  const [activeTab, setActiveTab] = useState('Food');
  const { location, tabs, featuredOrder, secondaryItem } = PHONE_MOCKUP_DATA;

  return (
    <div className="relative mx-auto w-[268px] sm:w-[285px]">
      {/* Floating 20% off Dine-In badge */}
      <div
        data-gsap="hero-badge"
        className="absolute -left-14 top-14 z-20 -rotate-6 rounded-xl bg-[#DF2B2B] px-3.5 py-2 text-white shadow-lg"
      >
        <p className="text-[13px] font-extrabold leading-tight">20% off</p>
        <p className="text-[10px] font-medium text-white/90">Dine-In</p>
      </div>

      {/* Phone outer bezel */}
      <div className="relative overflow-hidden rounded-t-[38px] border-[8px] border-b-0 border-[#18120F] bg-white shadow-2xl">
        {/* Dynamic island / speaker */}
        <div className="mx-auto mt-2.5 h-3.5 w-16 rounded-full bg-[#18120F]" />

        {/* Screen content */}
        <div className="px-3.5 pb-0 pt-3">
          {/* Location header */}
          <div className="mb-3">
            <p className="text-[10px] font-medium text-[#8C8278]">Delivering to</p>
            <p className="text-[13px] font-bold text-[#18120F]">{location}</p>
          </div>

          {/* Category tabs */}
          <div className="mb-3 flex items-center gap-1.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold transition ${
                    isActive
                      ? 'bg-[#DF2B2B] text-white shadow-xs'
                      : 'bg-[#F7F2E3] text-[#5C534A] hover:bg-[#efe6cc]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Featured food card */}
          <div className="mb-3 overflow-hidden rounded-2xl border border-[#F0EDE6] bg-white shadow-xs">
            <div className="h-[116px] w-full overflow-hidden">
              <img
                src={featuredOrder.image}
                alt={featuredOrder.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-[12px] font-bold text-[#18120F]">
                  {featuredOrder.title}
                </p>
                <span className="shrink-0 text-[12px] font-extrabold text-[#DF2B2B]">
                  {featuredOrder.price}
                </span>
              </div>
              <p className="mt-0.5 text-[10px] font-medium text-[#8C8278]">
                {featuredOrder.meta}
              </p>
            </div>
          </div>

          {/* Live order progress pill */}
          <div className="mb-3 rounded-xl bg-[#FDF9EE] p-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold">
              <span className="text-[#18120F]">{featuredOrder.statusLabel}</span>
              <span className="text-[#DF2B2B]">{featuredOrder.eta}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFE7D2]">
              <div
                className="h-full rounded-full bg-[#DF2B2B]"
                style={{ width: `${featuredOrder.progressPercent}%` }}
              />
            </div>
          </div>

          {/* Secondary peek card */}
          <div className="overflow-hidden rounded-t-2xl border border-b-0 border-[#F0EDE6]">
            <img
              src={secondaryItem.image}
              alt={secondaryItem.title}
              className="h-[74px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
