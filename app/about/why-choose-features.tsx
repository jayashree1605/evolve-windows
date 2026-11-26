"use client";

import { useState } from "react";

type Feature = {
  title: string;
  description: string;
};

export default function WhyChooseFeatures({
  features,
}: {
  features: Feature[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="relative mx-auto mt-12 max-w-4xl lg:mt-14">
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-[22px] top-8 w-px bg-white/25"
      />
      <ol className="relative">
        {features.map((feature, index) => {
          const number = String(index + 1).padStart(2, "0");
          const triggerId = `why-choose-trigger-${number}`;
          const panelId = `why-choose-panel-${number}`;
          const isActive = activeIndex === index;

          return (
            <li
              key={feature.title}
              className="border-b border-white/20 first:border-t"
            >
              <button
                id={triggerId}
                type="button"
                aria-controls={panelId}
                aria-expanded={isActive}
                onClick={() =>
                  setActiveIndex(isActive ? null : index)
                }
                className="group flex w-full items-center gap-5 py-4 text-left sm:py-5"
              >
                <span
                  className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border font-serif text-lg transition duration-300 ${
                    isActive
                      ? "border-[#E0C27A] bg-[#E0C27A] text-[#292A27] shadow-[0_0_22px_rgba(224,194,122,.3)]"
                      : "border-white/45 bg-[#171815]/70 text-white group-hover:border-[#E0C27A] group-hover:text-[#E0C27A]"
                  }`}
                >
                  {number}
                </span>
                <span
                  className={`flex-1 font-serif text-lg transition-colors duration-300 sm:text-xl ${
                    isActive
                      ? "text-white"
                      : "text-white/75 group-hover:text-white"
                  }`}
                >
                  {feature.title}
                </span>
                <span
                  aria-hidden="true"
                  className={`pr-2 text-2xl transition duration-300 ${
                    isActive
                      ? "rotate-45 text-[#E0C27A]"
                      : "text-white/55 group-hover:text-white"
                  }`}
                >
                  +
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                hidden={!isActive}
                className={isActive ? "why-choose-content" : undefined}
              >
                <p className="ml-16 max-w-3xl pb-6 pr-8 text-sm leading-7 text-stone-100 sm:text-base">
                  {feature.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
