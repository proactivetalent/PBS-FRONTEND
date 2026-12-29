"use client";
import { PageHero } from "@/components/site/kit";

import CustomImage from "@/app/CustomImage";
import { ArrowLeft, CalendarDays, Bookmark } from "lucide-react";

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
            src="/PBS Assets/alertguide/guide4/intro.webp"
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
            <div className="w-full rounded-3xl py-4 px-8">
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
            <div className="w-full rounded-3xl py-4 px-8">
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
            <img src="/PBS Assets/alertguide/guide4/interface.webp" alt="Accessing Property Profile" className="w-full h-auto object-contain" />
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
        items2: step.items2 || [],
        title2: step.title2 || "",
        icon2: step.icon2 || "",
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
                  
                  {/* Check if there's a second items array and render it with title2 and icon2 if provided */}
                  {step.items2 && Array.isArray(step.items2) && step.items2.length > 0 && (
                    <div className="mt-8">
                      {(step.title2 || step.icon2) && (
                        <div className="flex items-center gap-3 mb-4">
                          {step.icon2 && (
                            <img
                              src={step.icon2}
                              alt="Step icon 2"
                              className="h-12 w-12 object-contain"
                            />
                          )}
                          {step.title2 && (
                            <h3 className="text-2xl font-poppins font-semibold text-[#2F5A29]">
                              {step.title2}
                            </h3>
                          )}
                        </div>
                      )}
                      {renderStepItems(step.items2)}
                    </div>
                  )}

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

const CustomInspectionsModule = ({ module }) => {
  if (!module) return null;

  return (
      <section className="rounded-3xl">
        <div className="flex flex-col text-[#4B5551]">
          <h3 className="text-2xl mb-6 md:text-3xl font-poppins tracking-tight bg-white p-4 rounded-[15px] tracking-wide">
            {module.heading}
          </h3>
          <div className="flex flex-col lg:flex-row gap-4 justify-center items-center">
             <div className="w-full lg:w-1/2">
             <div className="flex items-center gap-3 mb-4">
                <img
                  src={module.icon}
                  alt="Step icon"
                  className="h-12 w-12 object-contain"
                />
                <h3 className="text-2xl font-poppins font-semibold text-[#2F5A29]">
                  {module.title}
                </h3>
              </div>
               <ul className="list-decimal ml-4  text-base font-poppins leading-relaxed">
                 {module.items?.map((item, index) => {
                   const itemData = typeof item === "string" ? { text: item } : item || {};
                   const itemText = itemData.text;
                   const subpoints = Array.isArray(itemData.subpoints) ? itemData.subpoints : [];
                   
                   return (
                     <li key={index} className="text-base text-[#4B5551] font-poppins leading-relaxed">
                       {itemText}
                       {subpoints.length > 0 && (
                         <ul className="ml-4 list-disc list-inside marker:text-[#2F5A29] text-sm md:text-base">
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
               </ul>
               <p className="mb-4 text-base font-poppins">
            {module.suffix}
          </p>

             </div>
            <div className="w-full lg:w-1/2">
              <img src="/PBS Assets/alertguide/guide4/custom_inspection.webp" alt="Settings" className="w-full h-auto object-contain" />
            </div>
          </div>
          
        </div>
      </section>
  );
};

const NotificationsModule = ({ module }) => {
  if (!module) return null;

  return (
    <section className="rounded-3xl">
      <div className="flex flex-col text-[#4B5551]">
        <h3 className="text-2xl md:text-3xl mb-10 font-poppins tracking-tight bg-white p-4 rounded-[15px] tracking-wide">
          {module.heading}
        </h3>
        {module.paragraphs?.map((paragraph, index) => (
          <p
            key={index}
            className="text-base text-[#1F2624] font-poppins leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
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
        {module.items && module.items.length > 0 && (
          <ul className="list-none ml-4 text-base font-poppins leading-relaxed text-[#4B5551]">
            {module.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

/**
 * Fourth Guide - Clean, minimal design with focus on content
 */
const FourthGuide = ({ post, tableOfContents, scrollToHeading }) => {
  return (
    <>
      {/* Header Section */}
      <div className="-mx-6 mb-12 md:-mx-12 lg:-mx-24">
        <PageHero compact actions={false} eyebrow="Guide 4" title={post.title} back={{ href: "/alert-system-guide", label: "All portal guides" }} />
      </div>

      {/* Content Section */}
      <div className="container mx-auto lg:w-[980px] xl:w-[1140px] 2xl:w-[1236px] 3xl:w-[1440px]">
        <div className="w-full">
          <div className="prose prose-invert max-w-none w-full">
            <div className="mb-12 w-full">
              {post.modules ? (
                <div className="flex flex-col gap-10">
                  <IntroductionModule module={post.modules.introduction} />
                  <AccesingPropertyProfileModule module={post.modules.accessingPropertyProfile} />
                  <FunctionsModule module={post.modules.functions} />
                  <CustomInspectionsModule module={post.modules.customInspections} />
                  <NotificationsModule module={post.modules.notifications} />
                  <ConclusionModule module={post.modules.conclusion} />
                </div>
              ) : (
                <div 
                  className="wordpress-content w-full text-[#1F2624] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FourthGuide;

