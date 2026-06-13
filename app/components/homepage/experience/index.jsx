"use client";

import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import experienceLottie from '../../../assets/lottie/code.json';
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";
import { useLanguage } from "@/utils/LanguageContext";

function Experience() {
  const { t, getLocalized, isMounted } = useLanguage();

  return (
    <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
        priority
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            {isMounted ? t('experience.title') : 'Experiencias'}
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex justify-center items-start">
            <div className="w-full h-full">
              <AnimationLottie animationPath={experienceLottie} />
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-6">
              {
                experiences.map(exp => {
                  const cardContent = (
                    <div className="p-3 relative">
                      <Image
                        src="/blur-23.svg"
                        alt="Hero"
                        width={1080}
                        height={200}
                        className="absolute bottom-0 opacity-80"
                      />
                      <div className="flex justify-center">
                        <p className="text-xs sm:text-sm text-[#16f2b3]">
                          {isMounted ? getLocalized(exp.duration) : exp.duration.es}
                        </p>
                      </div>
                      <div className="flex items-center gap-x-8 px-3 py-5">
                        <div className="text-violet-500  transition-all duration-300 hover:scale-125">
                          <BsPersonWorkspace size={36} />
                        </div>
                        <div>
                          <p className="text-base sm:text-xl mb-2 font-medium uppercase text-white font-semibold">
                            {isMounted ? getLocalized(exp.title) : exp.title.es}
                          </p>
                          <p className="text-sm sm:text-base text-gray-300">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  );

                  return (
                    <GlowCard key={exp.id} identifier={`experience-${exp.id}`}>
                      {exp.link ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block no-underline hover:opacity-95 transition-opacity"
                          title={`Ver despliegue de ${exp.company}`}
                        >
                          {cardContent}
                        </a>
                      ) : (
                        cardContent
                      )}
                    </GlowCard>
                  );
                })
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;