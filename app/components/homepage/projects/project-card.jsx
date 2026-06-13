"use client";

import React from 'react';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useLanguage } from '@/utils/LanguageContext';

function ProjectCard({ project }) {
  const { language, getLocalized, isMounted } = useLanguage();

  const projectName = isMounted ? getLocalized(project.name) : project.name.es;
  const projectRole = isMounted ? getLocalized(project.role) : project.role.es;
  const projectDesc = isMounted ? getLocalized(project.description) : project.description.es;
  const projectFeatures = isMounted ? getLocalized(project.features) : project.features.es;

  const imageElement = (
    <>
      <Image
        src={project.image || "/png/placeholder.png"}
        alt={projectName}
        fill
        className="object-cover transition-transform duration-700 group-hover/img:scale-110 group-hover/img:rotate-1"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1224] via-transparent to-transparent opacity-80"></div>
    </>
  );

  return (
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] w-full flex flex-col lg:flex-row overflow-hidden">
      {/* Left Column: Code editor mockup */}
      <div className="w-full lg:w-[58%] border-b lg:border-b-0 lg:border-r border-[#1b2c68a0] flex flex-col">
        <div className="flex flex-row">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
          <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
        </div>
        <div className="px-4 lg:px-8 py-3 lg:py-5 relative border-b border-indigo-950">
          <div className="flex flex-row space-x-1 lg:space-x-2 absolute top-1/2 -translate-y-1/2">
            <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-red-400"></div>
            <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-orange-400"></div>
            <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-green-200"></div>
          </div>
          <p className="text-center ml-3 text-[#16f2b3] text-base lg:text-lg font-mono">
            {projectName.replace(/\s+/g, '')}.json
          </p>
        </div>
        <div className="overflow-hidden p-4 lg:p-8 flex-grow">
          <code className="font-mono text-xs md:text-sm leading-relaxed block whitespace-pre-wrap">
            <div className="blink">
              <span className="mr-2 text-pink-500">const</span>
              <span className="mr-2 text-white">project</span>
              <span className="mr-2 text-pink-500">=</span>
              <span className="text-gray-400">{'{'}</span>
            </div>
            <div>
              <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
              <span className="text-gray-400">{`'`}</span>
              <span className="text-amber-300">{projectName}</span>
              <span className="text-gray-400">{`',`}</span>
            </div>

            <div className="ml-4 lg:ml-8 mr-2">
              <span className="text-white">tools:</span>
              <span className="text-gray-400">{` ['`}</span>
              {project.tools.map((tag, i) => (
                <React.Fragment key={i}>
                  <span className="text-amber-300">{tag}</span>
                  {project.tools.length - 1 !== i && (
                    <span className="text-gray-400">{`', '`}</span>
                  )}
                </React.Fragment>
              ))}
              <span className="text-gray-400">{"],"}</span>
            </div>
            <div>
              <span className="ml-4 lg:ml-8 mr-2 text-white">role:</span>
              <span className="text-gray-400">{`'`}</span>
              <span className="text-orange-400">{projectRole}</span>
              <span className="text-gray-400">{`',`}</span>
            </div>
            <div className="ml-4 lg:ml-8 mr-2">
              <span className="text-white">description:</span>
              <span className="text-gray-400">{`'`}</span>
              <span className="text-cyan-400">{projectDesc}</span>
              <span className="text-gray-400">{`',`}</span>
            </div>
            {projectFeatures && projectFeatures.length > 0 && (
              <div className="ml-4 lg:ml-8 mr-2">
                <span className="text-white">keyFeatures:</span>
                <span className="text-gray-400">{` ['`}</span>
                {projectFeatures.map((feat, i) => (
                  <React.Fragment key={i}>
                    <span className="text-amber-200">{feat}</span>
                    {projectFeatures.length - 1 !== i && (
                      <span className="text-gray-400">{`', '`}</span>
                    )}
                  </React.Fragment>
                ))}
                <span className="text-gray-400">{"],"}</span>
              </div>
            )}
            <div>
              <span className="text-gray-400">{`};`}</span>
            </div>
          </code>
        </div>
      </div>

      {/* Right Column: Visual Showcase */}
      <div className="w-full lg:w-[42%] flex flex-col justify-between p-6 lg:p-8 relative bg-[#0d1224]/40 bg-gradient-to-b from-transparent to-[#0a0d37]/50">
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="group/img relative rounded-lg overflow-hidden border border-[#1b2c68a0] bg-[#0d1224] aspect-video w-full shadow-[0_0_20px_rgba(0,0,0,0.5)] block cursor-pointer"
            title={isMounted && language === 'en' ? `View live demo of ${projectName}` : `Ver demo en vivo de ${projectName}`}
          >
            {imageElement}
          </a>
        ) : (
          <div className="group/img relative rounded-lg overflow-hidden border border-[#1b2c68a0] bg-[#0d1224] aspect-video w-full shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            {imageElement}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-4 flex-grow justify-end">
          <h3 className="text-[#16f2b3] font-bold text-lg lg:text-xl tracking-wide">
            {projectName}
          </h3>
          <p className="text-gray-300 text-xs md:text-sm line-clamp-3">
            {projectDesc}
          </p>

          <div className="flex gap-4 mt-2">
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-full border border-pink-500 text-white bg-pink-500/10 transition-all duration-300 hover:bg-pink-600 hover:text-white hover:shadow-[0_0_15px_rgba(236,72,153,0.4)] cursor-pointer select-none hover:scale-105 active:scale-95 no-underline"
              >
                <FaGithub size={18} />
                <span>{isMounted && language === 'en' ? 'Code' : 'Código'}</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold rounded-full border border-[#16f2b3] text-white bg-[#16f2b3]/10 transition-all duration-300 hover:bg-[#16f2b3] hover:text-[#0d1224] hover:shadow-[0_0_15px_rgba(22,242,179,0.4)] cursor-pointer select-none hover:scale-105 active:scale-95 no-underline"
              >
                <FaExternalLinkAlt size={14} />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;