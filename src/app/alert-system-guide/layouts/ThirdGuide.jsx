"use client";
import { PageHero } from "@/components/site/kit";

import CustomImage from "@/app/CustomImage";
import { ArrowLeft, CalendarDays, Bookmark } from "lucide-react";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


const IntroductionModule = ({ module }) => {
  if (!module) return null;

  return (
    <section className="rounded-3xl">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center lg:items-start">
        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl md:text-3xl font-poppins tracking-tight text-[#1F2624] font-semibold leading-snug">
            {module.heading}
          </h2>
          {module.paragraphs?.map((paragraph, index) => (
            <p
              key={index}
              className="mt-6 text-base text-[#1F2624] font-poppins leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <img
            src="/PBS Assets/alertguide/guide3/intro.webp"
            alt="Introduction"
            className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-none h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

const AccesingPropertyProfileModule = ({ module }) => {
  if (!module) return null;

  return (
    <section className="rounded-3xl">
      <div className="flex flex-col">
        <h3 className="text-2xl mb-6 md:text-3xl font-poppins tracking-tight text-[#1F2624] font-semibold">
          {module.heading}
        </h3>

        <div className="flex my-10 gap-8 flex-col lg:flex-row">
          <div className="flex flex-col gap-4 w-full lg:w-1/2 justify-center items-center">
            <div className="w-full bg-white rounded-3xl py-4 px-8">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={module.icon1}
                  alt="Step icon"
                  className="h-12 w-12 object-contain"
                />
                <h3 className="text-2xl font-poppins font-semibold text-[#2F5A29]">
                  {module.title1}
                </h3>
              </div>
              {module.paragraph1?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-2 text-base text-[#1F2624] font-poppins leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="w-full bg-white rounded-3xl py-4 px-8">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={module.icon2}
                  alt="Step icon"
                  className="h-12 w-12 object-contain"
                />
                <h3 className="text-2xl font-poppins font-semibold text-[#2F5A29]">
                  {module.title2}
                </h3>
              </div>
              {module.paragraph2?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-2 text-base text-[#1F2624] font-poppins leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <img src="/PBS Assets/alertguide/guide3/property_profile.webp" alt="Accessing Property Profile" className="w-full h-auto object-contain" />
          </div>
        </div>
        <p className="text-[#1F2624] mb-4 text-base font-poppins">
          {module.paragraphs}
        </p>


      </div>
    </section>
  );
};

const FunctionsModule = ({ module }) => {
  if (!module) return null;

  const resolveMediaConfig = (mediaValue) => {
    if (!mediaValue) return null;

    if (typeof mediaValue === "object" && !Array.isArray(mediaValue)) {
      return {
        src: mediaValue.src || null,
        containerClass: mediaValue.containerClass || "",
        imageClass: mediaValue.imageClass || "",
      };
    }

    if (typeof mediaValue === "string") {
      return {
        src: mediaValue,
        containerClass: "",
        imageClass: "",
      };
    }

    return null;
  };

  const renderStepItems = (items = []) => {
    if (!Array.isArray(items) || items.length === 0) return null;

    return (
      <ol className="my-4 mb-6 list-disc list-inside marker:text-[#2F5A29] marker:font-semibold">
        {items.map((rawItem, index) => {
          const itemData = typeof rawItem === "string" ? { text: rawItem } : rawItem || {};
          const itemText = itemData.text;
          const subpoints = Array.isArray(itemData.subpoints) ? itemData.subpoints : [];

          if (!itemText) {
            return null;
          }

          return (
            <li key={index} className="text-base text-[#4B5551] font-poppins leading-relaxed">
              {itemText}
              {subpoints.length > 0 && (
                <ul className="ml-6 list-disc list-inside marker:text-[#2F5A29] text-sm md:text-base">
                  {subpoints.map((subpoint, subIndex) => (
                    <li key={subIndex} className="text-[#4B5551] font-poppins leading-relaxed">
                      {subpoint}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    );
  };

  const normalizedSteps = (() => {
    if (Array.isArray(module.steps) && module.steps.length > 0) {
      return module.steps.map((step, index) => ({
        title: step.title || step.heading || step.subheading || `Step ${index + 1}`,
        description: step.description || step.desc || "",
        footer: step.footer || step.listFooter || "",
        icon: step.icon,
        banner: resolveMediaConfig(step.banner ?? step.bannerImage),
        items: step.items || [],
        alignment: step.alignment || (index % 2 === 1 ? "reverse" : "default")
      }));
    }

    const legacySteps = [
      {
        title: module.subheading,
        description: module.stepDescription || module.desc,
        footer: module.stepFooter || module.footer || "",
        icon: module.icon || "/PBS Assets/alertguide/reg_icon.png",
        banner: resolveMediaConfig(module.banner || module.bannerImage),
        items: module.items || [],
        alignment: "default"
      },
      {
        title: module.subheading1,
        description: module.stepDescription1 || module.desc1,
        footer: module.stepFooter1 || module.footer1 || "",
        icon: module.icon1 || "/PBS Assets/alertguide/mail_icon.png",
        banner: resolveMediaConfig(module.banner1 || module.bannerImage1),
        items: module.items1 || [],
        alignment: "reverse"
      }
    ].filter(
      (step) =>
        step &&
        (step.title || (Array.isArray(step.items) && step.items.length > 0))
    );

    return legacySteps;
  })();

  if (normalizedSteps.length === 0) {
    return null;
  }

  return (
    <section className="rounded-3xl">
      {module.heading && (
        <h2 className="text-2xl md:text-3xl font-poppins tracking-tight text-[#1F2624] font-semibold leading-snug">
          {module.heading}
        </h2>
      )}

      {module.desc && (
        <p className="my-6 text-base md:text-lg text-[#4B5551] font-poppins leading-relaxed">
          {module.desc}
        </p>
      )}

      <div className="flex flex-col gap-16">
        {normalizedSteps.map((step, index) => {
          const isReversed =
            step.alignment === "reverse" ||
            step.alignment === "right" ||
            step.alignment === "rtl";
          const iconSrc =
            step.icon ||
            (index === 0
              ? "/PBS Assets/alertguide/reg_icon.png"
              : "/PBS Assets/alertguide/mail_icon.png");
          const banner = resolveMediaConfig(step.banner);

          const imageJustifyClass = isReversed
            ? "justify-center md:justify-start"
            : "justify-center md:justify-end";

          return (
            <div key={`${step.title}-${index}`} className="flex flex-col gap-6">
              <div
                className={`flex flex-col md:flex-row gap-6 ${isReversed ? "md:flex-row-reverse" : ""
                  }`}
              >
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div className="flex items-center gap-3">
                    <img
                      src={iconSrc}
                      alt="Step icon"
                      className="h-12 w-12 object-contain"
                    />
                    <h3 className="text-2xl font-poppins font-semibold text-[#2F5A29]">
                      {step.title}
                    </h3>
                  </div>

                  {step.description && (
                    <p className="mt-4 text-base text-[#4B5551] font-poppins leading-relaxed">
                      {step.description}
                    </p>
                  )}

                  {renderStepItems(step.items)}

                  {step.footer && (
                    <p className="text-sm md:text-base font-poppins text-[#4B5551] leading-relaxed">
                      {step.footer}
                    </p>
                  )}
                </div>

                <div
                  className={`w-full md:w-1/2 flex flex-row gap-4 ${imageJustifyClass}`}
                >
                  {banner?.src && (
                    <div className={banner.containerClass || ""}>
                      <img
                        src={banner.src}
                        alt="Step banner"
                        className={banner.imageClass || ""}
                      />
                    </div>
                  )}
                </div>
              </div>
              {index < normalizedSteps.length - 1 && (
                <div className="h-[2px] w-full bg-white rounded-full opacity-25" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

const ConclusionModule = ({ module }) => {
  if (!module) return null;

  return (
    <section className="rounded-3xl">
      <div className="flex flex-col text-[#4B5551]">
        <h3 className="text-2xl mb-6 md:text-3xl font-poppins tracking-tight bg-white p-4 rounded-[15px] tracking-wide">
          {module.heading}
        </h3>
        {module.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-2 text-base text-[#1F2624] font-poppins leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
      </div>
    </section>
  );
};



/**
 * Third Guide - Image and content side by side
 */
const ThirdGuide = ({ post, tableOfContents, scrollToHeading }) => {
  const headerRef = useRef(null);
  const splitRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const animateElement = (ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    };

    if (headerRef.current) animateElement(headerRef);
    if (splitRef.current) animateElement(splitRef);
    if (contentRef.current) animateElement(contentRef);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      {/* Header Section */}
      {/* Large Hero Section */}
      <div className="-mx-6 mb-12 md:-mx-12 lg:-mx-24">
        <PageHero compact actions={false} eyebrow="Guide 3" title={post.title} back={{ href: "/alert-system-guide", label: "All portal guides" }} />
      </div>

      {/* Content Section - Full Width */}
      <div className="container mx-auto lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">


          {/* Center Column - Main Content */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="w-full mx-auto lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px]">
              <div className="w-full">
                <div className="prose prose-invert max-w-none w-full">
                  <div className="mb-12 w-full">
                    {post.modules ? (
                      <div className="flex flex-col gap-10">
                        <IntroductionModule module={post.modules.introduction} />
                        <AccesingPropertyProfileModule module={post.modules.accessingPropertyProfile} />
                        <FunctionsModule module={post.modules.functions} />
                        <ConclusionModule module={post.modules.conclusion} />
                      </div>
                    ) : (
                      <div
                        className="wordpress-content w-full"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>
    </>
  );
};

export default ThirdGuide;

