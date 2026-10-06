"use client";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building, Dot, DotIcon, HomeIcon, ReceiptText } from "lucide-react";
import React, { useEffect, useRef } from "react";
import CTA2 from "@/components/CTA2";
import WhyNycTrustsBento from "./WhyNycTrustsBento";

gsap.registerPlugin(ScrollTrigger);

const iconClassName =
  "mx-auto mb-2 sm:mb-4 w-10 h-8 sm:w-12 sm:h-10 md:w-[55px] md:h-[40px] text-[#8AD5B7]";

/** Decorative metric icons — aria-hidden; labels sit in adjacent text. */
const PropertiesIcon = () => (
  <svg
    viewBox="0 0 70 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={iconClassName}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M8 44V12h22v32M30 20h28v24H30M14 44V36h10v8M16 28h3M23 28h3M16 20h3M23 20h3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M44 20l14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ViolationsIcon = () => (
  <svg
    viewBox="0 0 56 49"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={iconClassName}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M6 45V8h12v37M38 45V8h12v37M18 28h20v17H18M22 45V38h4v7M30 45V38h4v7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 14h4M10 20h4M10 26h4M10 32h4M42 14h4M42 20h4M42 26h4M42 32h4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const DevelopedIcon = () => (
  <svg
    viewBox="0 0 68 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={iconClassName}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M4 46V22h16v24M24 46V14h16v32M44 46V6h16v40"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 28h8M8 34h8M8 40h8M28 20h8M28 26h8M28 32h8M28 38h8M48 12h8M48 18h8M48 24h8M48 30h8M48 36h8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const AboutCompany = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const elements = containerRef.current.querySelectorAll(".gsap-animate");

    gsap.from(elements, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 50,
      duration: 0.6,
      stagger: 0.3,
      delay: 0.3,
    });
  }, []);

  // Count-up animation for numbers when they enter the viewport
  useEffect(() => {
    if (!containerRef.current) return;
    const counters = containerRef.current.querySelectorAll('.count-up');

    counters.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = parseFloat(el.getAttribute('data-duration') || '1.6');

      const obj = { value: 0 };
      gsap.to(obj, {
        value: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          const current = Math.round(obj.value);
          // Format with commas for large numbers
          const formatted = current.toLocaleString('en-US');
          // For "Million" suffix we keep the raw number (e.g., 5) and suffix
          if (suffix === ' Million') {
            el.textContent = `${current}${suffix}`;
          } else {
            el.textContent = `${formatted}${suffix}`;
          }
        },
      });
    });
  }, []);

  const aboutItems = [
    {
      icon: HomeIcon,
      title: "Properties Monitored",
      amount: 1453,
    },
    {
      icon: ReceiptText,
      title: "Corrected Violations",
      amount: 9852,
    },
    {
      icon: Building,
      title: "Square Foot Developed",
      amount: 4853018,
    },
  ];

  const services = [
    "Compliance Inspections",
    "Expediting & Permitting",
    "Annual Mailings",
    "Owner Representation",
    "Portfolio Management",
    "Consultancy over your Projects",
  ];

  return (
    <div className="bg-[#2B3331]" ref={containerRef}>
      <div className="container px-4 lg:px-0 lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px] min-h-[550px] mx-auto pt-8 sm:pt-12 lg:pt-16 flex flex-col lg:flex-row justify-between gap-5 xl:gap-8 pb-8 sm:pb-12 mb-8 sm:mb-12 lg:mb-16">
        {/* Left Side - What we Specialize in */}
        <div className="lg:w-[50%] 3xl:w-[680px] gsap-animate flex flex-col justify-between">
          {/* What we Specialize in */}
          <div className="w-full flex flex-col md:flex-row gap-3 lg:items-center lg:justify-between px-4 sm:px-8 md:px-12 lg:px-20 text-[#D9D9D9] min-h-40 lg:min-h-[100%] bg-[#1E2322] rounded-2xl box-border relative overflow-hidden py-6 sm:py-8 lg:py-0">
            {/* Background pattern */}
            <div className="absolute inset-0 pointer-events-none">
              <img src="/PBS Assets/homepage/numbers/bg-pattern.png" alt="background pattern" className="w-full h-full object-cover object-center" />
            </div>
            <div className="relative z-10">
              <Image
                src="/PBS%20Assets/homepage/pbs-construction-compliance-specialists.avif"
                alt=""
                width={96}
                height={118}
                sizes="(max-width:768px) 100vw, 50vw"
                quality={80}
                loading="lazy"
                className="object-contain h-12 sm:h-16 md:h-20 lg:h-[80px] w-auto mb-2 sm:mb-3"
              />

              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase font-conthrax font-semibold text-[#DCE2E2] mb-2 sm:mb-3">
                What we Specialize in
              </h2>
              <p className="box-border mb-2 sm:mb-3 text-sm sm:text-base font-bold font-poppins text-[#C5D3CD]">Precision Trust vision Transformation</p>
              <ul className="flex flex-col justify-start items-start gap-1 w-full lg:w-3/5 mb-4 sm:mb-0">
                {services.map((service, index) => (
                  <li key={index} className="flex justify-start items-start">
                    <span className="text-xs sm:text-xs md:text-sm xl:text-sm text-[#D9D9D9] font-semibold">• {service}</span>
                  </li>
                ))}
              </ul>
              <div className="w-full flex flex-col items-start sm:items-end justify-start xl:gap-6 mt-4 sm:mt-0">
                <CTA2 text={"Our Offerings"} href="/services" styling="bg-[#8AD5B7] text-[#37403D] hover:from-brand-green1 hover:to-brand-green2 font-semibold w-auto px-2 lg:px-4 transition-colors mt-0 rounded-3xl text-xs sm:text-sm lg:text-sm" />
              </div>
            </div>
          </div>

        </div>
        {/* Right Side - Numbers That Matter */}

        <div className="lg:w-[50%] 3xl:w-[680px] gsap-animate">

          <div className="flex flex-col px-4 sm:px-8 md:px-12 lg:px-20 justify-around bg-[linear-gradient(180deg,rgba(31,31,31,0.4)_0%,rgba(44,44,44,0.4)_20%,rgba(43,43,43,0.4)_24%,rgba(14,14,14,0.4)_62%)] rounded-2xl min-h-[40vh] lg:min-h-[100%] py-6 sm:py-8 lg:py-0">
            <div className="mb-4 sm:mb-6 lg:mb-0">
              <img src="/PBS Assets/homepage/numbers/numbers.png" alt="" className="w-12 sm:w-16 md:w-20 lg:w-[75px] mb-3 sm:mb-4 lg:mb-6" />
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase font-conthrax font-semibold text-[#DCE2E2] mb-2 sm:mb-3">
                Numbers that matter
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-4 md:gap-8 lg:gap-12 text-white mx-0 sm:mx-4 lg:mx-20">
              <div className="flex flex-col items-center min-h-[140px] sm:h-[180px] justify-between w-full sm:w-auto">
                <div>
                  <PropertiesIcon />
                  <p className="text-center font-poppins text-xs sm:text-sm md:text-base font-bold">Properties Monitored</p>
                </div>
                <div className="w-24 sm:w-32 md:w-[140px] bg-[#8AD5B7] h-1 rounded-xl my-2 sm:my-0" aria-hidden="true" />
                <div className="font-bold font-poppins text-lg sm:text-xl md:text-2xl lg:text-[24px] xl:text-[28px] 2xl:text-[32px] 3xl:text-[32px] count-up" data-target="1453" data-suffix="+" data-duration="3">0</div>
              </div>

              <div className="flex flex-col items-center min-h-[140px] sm:h-[180px] justify-between w-full sm:w-auto">
                <div>
                  <ViolationsIcon />
                  <p className="text-center font-poppins text-xs sm:text-sm md:text-base font-bold">Corrected Violations</p>
                </div>
                <div className="w-24 sm:w-32 md:w-[140px] bg-[#8AD5B7] h-1 rounded-xl my-2 sm:my-0" aria-hidden="true" />
                <div className="font-bold font-poppins text-lg sm:text-xl md:text-2xl lg:text-[24px] xl:text-[28px] 2xl:text-[32px] 3xl:text-[32px] count-up" data-target="9852" data-suffix="+" data-duration="4.5">0</div>
              </div>

              <div className="flex flex-col items-center min-h-[140px] sm:h-[180px] justify-between w-full sm:w-auto">
                <div>
                  <DevelopedIcon />
                  <p className="text-center font-poppins text-xs sm:text-sm md:text-base font-bold">Square Foot Developed</p>
                </div>
                <div className="w-24 sm:w-32 md:w-[140px] bg-[#8AD5B7] h-1 rounded-xl my-2 sm:my-0" aria-hidden="true" />
                <div className="font-bold font-poppins text-lg sm:text-xl md:text-2xl lg:text-[24px] xl:text-[28px] 2xl:text-[32px] 3xl:text-[32px] count-up" data-target="4.8" data-suffix=" Million" data-duration="6">0</div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <WhyNycTrustsBento />
    </div>
  );
};

export default AboutCompany;