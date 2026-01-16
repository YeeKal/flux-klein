'use client';
import { useState, useEffect } from 'react';
import { useTranslations,useLocale, useMessages } from 'next-intl';
import {
  BRAND_NAME,
  DOMAIN_NAME,
  LOGO_URL,
} from "@/lib/constants";
import Image from "next/image";
import {languageMap} from '@/i18n/config';
import { Languages } from 'lucide-react';
import { Link } from '@/i18n/routing';
const FriendsLinks = [
  { text: 'Deploy on Runpod', href: 'https://runpod.io?ref=5kdp9mps' }

];



export default function Footer() {
  const t = useTranslations('common.footer');
  const messages = useMessages();
  const [currentYear, setCurrentYear] = useState<number>(2025);
  const sections = t.raw('sections') as any[];
  const locale = useLocale();

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 border-t py-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
        <div className="max-w-2xl">
          <Image
            src={LOGO_URL}
            alt={BRAND_NAME}
            width={48}
            height={48}
          />
          <p className="text-xl font-bold">{DOMAIN_NAME}</p>
          <p className="text-muted-foreground">
            {t('tagline')}
          </p>
        </div>

        {sections.map((section,index) => (
          <div key={index}>
            <p className="font-medium text-muted-foreground uppercase">{section.title}</p>
            <div className="mt-4 grid grid-cols-1 space-y-2 text-sm">
              {section.links.map((link: any, index: number) => (
                <a
                  key={index}
                  href={link.href}
                  className="transition hover:opacity-75 hover:text-teal-600"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
        ))}

        {/* friends */}
        <div >
            <p className="font-medium text-muted-foreground uppercase">{t(`friendslinklabel`)}</p>
            <div className="mt-4 grid grid-cols-1 space-y-2 text-sm">
              {FriendsLinks.map((link: any, index: number) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  className="transition hover:opacity-75 hover:text-teal-600"
                >
                  {link.text}
                </a>
              ))}
            </div>
            
          </div>

      </div>

 <div className="flex items-center justify-center gap-2 py-8">
      <Languages className="h-4 w-4 text-muted-foreground" />
      <span className="sr-only">switch language</span>
      <div className="flex flex-wrap gap-1">
        {Object.entries(languageMap).map(([key, label]) => (
          <Link
            key={key}
            href="/"
            locale={key}
            // 保留当前路径，但切换语言
            // next-intl 的 Link 会自动保持 pathname/query/hash
            replace
            aria-label={`switch to ${label}`}
            className={`inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-colors
              ${locale === key
                ? 'bg-primary text-primary-foreground shadow'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>


      <div className="flex flex-col items-center pt-8">
                <p className="mt-4 text-xs">
          &copy; {currentYear} {BRAND_NAME}. {t('copyright')}
        </p>
          <p  className="text-center text-xs text-muted-foreground pt-4">

    {t("disclaimer")}
  </p>
      </div>
    </footer>
  );
}
