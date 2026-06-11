"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const menuItems = [
  { label: "Beranda", href: "/" },
  { label: "Fakta & Data", href: "/fakta-data" },
  { label: "Dampak", href: "/dampak" },
  { label: "Prosedur", href: "/tata-cara" },
  { label: "Kuis", href: "/kuis" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo + Nama */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/logo-itsnu.png"
              alt="Logo ITSNU Pekalongan"
              width={36}
              height={36}
              className="object-contain"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-green-700 text-sm tracking-wide">
                Sistem Edukasi Pernikahan
              </span>
              <span className="text-gray-400 text-[10px] hidden sm:block">
                ITSNU Pekalongan
              </span>
            </div>
          </Link>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200
                    ${isActive
                      ? "bg-green-700 text-white"
                      : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Hamburger Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors
                  ${isActive
                    ? "bg-green-700 text-white"
                    : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}