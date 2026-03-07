'use client';

import { NAV_ITEMS } from '@/lib/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CiGlobe, CiMenuFries } from "react-icons/ci";
import { useMemo } from 'react';
import { useTranslation } from "react-i18next";

const NavItems = () => {
  const { t, i18n } = useTranslation();
  const pathname = usePathname();

  const changeLanguage = (lng: string) => {
    localStorage.setItem("lang", lng);
    i18n.changeLanguage(lng);
  };

  const isActive = (path: string) => {
    if (path === "/") return pathname === path;
    return pathname.startsWith(path);
  };

  const currentLanguageLabel = useMemo(() => {
    if (i18n.language.startsWith("fr")) return "Fr";
    if (i18n.language.startsWith("ar")) return "Ar";
    return "En";
  }, [i18n.language]);

  return (
    <div className="flex items-center gap-3">
      <ul className="hidden md:flex items-center gap-6">
        {NAV_ITEMS.map((item, index) => (
          <li key={index}>
            <Link
              href={item.href}
              className={`hover:text-orange-400 transition-colors font-medium ${isActive(item.href) ? "text-orange-500" : "text-stone-600"}`}
            >
              {t(item.label)}
            </Link>
          </li>
        ))}
      </ul>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="h-9 px-3">
            <CiGlobe /> {currentLanguageLabel}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => changeLanguage("fr")}>Francais</DropdownMenuItem>
            <DropdownMenuItem onClick={() => changeLanguage("ar")}>العربية</DropdownMenuItem>
            <DropdownMenuItem onClick={() => changeLanguage("en")}>English</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="h-9 w-9 p-0 md:hidden">
            <CiMenuFries />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            {NAV_ITEMS.map((item, index) => (
              <DropdownMenuItem key={index} asChild>
                <Link href={item.href}>{t(item.label)}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default NavItems;
