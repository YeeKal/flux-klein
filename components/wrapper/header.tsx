'use client'
import { Link } from "@/i18n/routing";
import { useState } from "react";
import { Box, Images, Radical, User, Sparkles} from "lucide-react";
import { LOGO_URL, BRAND_NAME, DEMO_URL } from "@/lib/constants";
import Image from "next/image";
import AccountWrapper from "./account";
import { ToolMetaConfig } from "@/lib/config/tool-types";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./language-switcher";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
interface HeaderProps {
  toolMetaConfigs?: ToolMetaConfig[];
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium hover:bg-accent/50 hover:text-primary">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug ">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}

export function ModelsNavDropDown({ modelsLabel, toolMetaConfigs }: { modelsLabel: string; toolMetaConfigs?: ToolMetaConfig[] }) {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          {/* 触发器 */}
          <NavigationMenuTrigger className="bg-transparent hover:bg-accent/50">
            {/* 这里可以使用 i18n t("modelsLabel") */}
            <span>{modelsLabel}</span>
          </NavigationMenuTrigger>

          {/* 内容区域 */}
          <NavigationMenuContent>
            {/* 使用 ul 和 li 增加语义化 */}
            <ul className="grid w-[300px] gap-2 p-4  md:grid-cols-2 ">
              {toolMetaConfigs?.map((tool) => (
                <ListItem
                  key={tool.slug}
                  title={tool.name}
                  href={`/models/${tool.slug}`}
                >

                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}


export function Header({ toolMetaConfigs }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations('common.header');


  const navText = [
    {
      label: t("createLabel"),
      href: DEMO_URL,
      icon: <Sparkles  className="mr-2 h-4 w-4"></Sparkles >,
    },
    {
      label: t("FeaturesLabel"),
      href: `/#features`,
      icon: <Box className="mr-2 h-4 w-4"></Box>,
    },

  ];


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background py-4 ">
      {/* katex is not needed */}
      <div className="container px-4 sm:px-6 flex items-center justify-between mx-auto">
        <div className="flex items-center gap-2">
          <Image
            src={LOGO_URL}
            alt={`${BRAND_NAME} logo`}
            width={48}
            height={48}
          />

          <Link
            href="/"
            className="font-bold text-xl bg-gradient-to-r from-[#5182ED]  to-[#D56575] bg-clip-text text-transparent no-underline"
          >
            {BRAND_NAME}
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">

          {navText.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center hover:text-primary hover:bg-accent hover:rounded-md px-2 py-1 transition-all duration-200 ease-in-out"
              prefetch={false}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}




          {/* {!session  && 
            <div className="flex items-center gap-4">
              <Link href="/login" className="hidden md:inline-flex">
                <Button variant="ghost">Login</Button>
              </Link>
            </div>
          } */}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {/* <ThemeToggle /> */}

          {/* Mobile Menu Button - Hidden on large screens */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            className="md:hidden"
          >
            <span className="sr-only">Menu</span>
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-x"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-menu"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </Button>
        </div>
        {/* <AccountWrapper /> */}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b shadow-lg z-50">
          <nav className="container mx-auto px-4 py-4 flex flex-col items-center gap-4">
            <ModelsNavDropDown modelsLabel={t("modelsLabel")} toolMetaConfigs={toolMetaConfigs} />


            {navText.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-center hover:text-primary hover:bg-accent hover:rounded-md px-2 py-1 transition-all duration-200 ease-in-out"
                prefetch={false}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
