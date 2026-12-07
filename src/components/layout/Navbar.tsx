"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Leadership", href: "#founder" },
  { name: "Process", href: "#advantages" },
  { name: "Projects", href: "#projects" },
  { name: "Stories", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1100] transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF8F5]/95 dark:bg-[#0A121C]/95 backdrop-blur-md border-b border-[#DCE5EC] dark:border-white/10 py-3 shadow-[0_8px_30px_-12px_rgba(15,27,41,0.1)]"
          : "bg-[#FAF8F5]/85 dark:bg-[#0A121C]/85 backdrop-blur-sm border-b border-[#DCE5EC]/60 dark:border-white/5 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Official AnalytIQ Logo */}
        <Link
          href="#"
          className="inline-flex items-center shrink-0 transition-transform duration-200 hover:opacity-90"
          aria-label="AnalytIQ Home"
        >
          <span className="inline-flex items-center rounded-md transition-colors duration-200 dark:bg-[#FAF8F5] dark:px-2.5 dark:py-1">
            <Image
              src="/assets/aistudio/Picture1_f5b5578d.png"
              alt="AnalytIQ — Interior Project Management Consultant"
              width={1148}
              height={321}
              priority
              className="h-8 md:h-9 w-auto object-contain"
            />
          </span>
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#334155] dark:text-slate-300 hover:text-[#186A97] dark:hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {link.name}
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E87A24] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + Primary Action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            suppressHydrationWarning
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DCE5EC] dark:border-white/15 bg-white dark:bg-[#142334] text-[#186A97] dark:text-[#F28C38] hover:border-[#186A97] dark:hover:border-[#8AB0CB] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186A97]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4 transition-transform duration-200" />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-200" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#186A97] hover:bg-[#125378] dark:bg-[#E87A24] dark:hover:bg-[#d16a18] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186A97]"
          >
            Contact Us
          </a>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DCE5EC] dark:border-white/15 bg-white dark:bg-[#142334] text-[#0F1B29] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186A97]"
            aria-label={
              mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#FAF8F5] dark:bg-[#0A121C] border-b border-[#DCE5EC] dark:border-white/10 px-6 py-6 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-[#0F1B29] dark:text-slate-200 hover:text-[#186A97] dark:hover:text-[#F28C38] py-3 border-b border-[#DCE5EC]/70 dark:border-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 w-full text-center px-5 py-3 text-sm font-semibold text-white bg-[#186A97] dark:bg-[#E87A24] rounded-lg"
              >
                Schedule Consultation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}