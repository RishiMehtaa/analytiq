"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { footerData } from "@data/footer";

export default function Footer() {
  const { companyName, tagline, contact, links } = footerData;
  const hasContact = contact.email || contact.phone || contact.address;

  return (
    <footer className="relative bg-[#FAF8F5] dark:bg-[#0A121C] border-t border-[#DCE5EC] dark:border-white/10 pt-16 pb-10 px-6 md:px-10">
      <motion.div
        initial={{ y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid gap-10 md:grid-cols-3">
          {/* Official Brand Logo & Tagline */}
          <div>
            <div className="inline-flex items-center rounded-md mb-4 dark:bg-[#FAF8F5] dark:px-3 dark:py-1.5">
              <Image
                src="/assets/aistudio/Picture1_f5b5578d.png"
                alt={companyName}
                width={1148}
                height={321}
                className="h-9 w-auto object-contain"
              />
            </div>
            <div className="h-px w-10 bg-[#E87A24] mb-4" />
            <p className="text-sm text-[#475569] dark:text-slate-400 leading-relaxed max-w-xs">
              {tagline}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F1B29] dark:text-[#F8FAFC] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#475569] dark:text-slate-400 hover:text-[#186A97] dark:hover:text-[#8AB0CB] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact / Practice Focus */}
          {hasContact ? (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F1B29] dark:text-[#F8FAFC] mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-[#475569] dark:text-slate-400">
                {contact.email && (
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-0.5 text-[#186A97] dark:text-[#8AB0CB] shrink-0" />
                    <a
                      href={`mailto:${contact.email}`}
                      className="hover:text-[#186A97] dark:hover:text-[#8AB0CB] transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 mt-0.5 text-[#186A97] dark:text-[#8AB0CB] shrink-0" />
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#186A97] dark:hover:text-[#8AB0CB] transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.address && (
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-0.5 text-[#186A97] dark:text-[#8AB0CB] shrink-0" />
                    <span>{contact.address}</span>
                  </li>
                )}
              </ul>
            </div>
          ) : (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F1B29] dark:text-[#F8FAFC] mb-4">
                Practice Focus
              </h3>
              <p className="text-sm text-[#475569] dark:text-slate-400 leading-relaxed">
                South Mumbai Iconic Towers · Luxury Residences · Large-Scale
                Turnkey Interior Execution
              </p>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#DCE5EC] dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            &copy;{" "}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            {companyName}. All rights reserved.
          </p>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-slate-400 hover:text-[#186A97] dark:hover:text-[#8AB0CB] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </motion.div>
    </footer>
  );
}