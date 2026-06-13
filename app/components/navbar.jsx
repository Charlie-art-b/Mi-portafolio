"use client";

import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { useLanguage } from "@/utils/LanguageContext";

function Navbar() {
  const { language, toggleLanguage, t, isMounted } = useLanguage();

  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className=" text-[#16f2b3] text-3xl font-bold">
            CARLOS ROBLES
          </Link>
        </div>

        <ul className="mt-4 flex h-screen max-h-0 w-full flex-col items-start text-sm opacity-0 md:mt-0 md:h-auto md:max-h-screen md:w-auto md:flex-row md:space-x-1 md:border-0 md:opacity-100 items-center" id="navbar-default">
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#about">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                {isMounted ? t('nav.about') : 'SOBRE MÍ'}
              </div>
            </Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#experience">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                {isMounted ? t('nav.experience') : 'EXPERIENCIA'}
              </div>
            </Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#skills">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                {isMounted ? t('nav.skills') : 'HABILIDADES'}
              </div>
            </Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#education">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                {isMounted ? t('nav.education') : 'EDUCACIÓN'}
              </div>
            </Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#projects">
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                {isMounted ? t('nav.projects') : 'PROYECTOS'}
              </div>
            </Link>
          </li>
          
          <li className="block px-4 py-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1b2c68] bg-[#0d1224]/90 text-white text-xs font-bold transition-all duration-300 hover:border-[#16f2b3] hover:text-[#16f2b3] hover:shadow-[0_0_15px_rgba(22,242,179,0.3)] cursor-pointer select-none"
              title={isMounted ? (language === 'es' ? 'Switch to English' : 'Cambiar a Español') : 'Cambiar Idioma'}
            >
              <span className="text-[#16f2b3]">🌐</span>
              {isMounted ? (
                <>
                  <span className={language === 'es' ? 'text-[#16f2b3]' : 'text-gray-400'}>ES</span>
                  <span className="text-gray-600 font-normal">|</span>
                  <span className={language === 'en' ? 'text-[#16f2b3]' : 'text-gray-400'}>EN</span>
                </>
              ) : (
                <>
                  <span className="text-[#16f2b3]">ES</span>
                  <span className="text-gray-600 font-normal">|</span>
                  <span className="text-gray-400">EN</span>
                </>
              )}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;