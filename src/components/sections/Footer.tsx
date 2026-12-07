// src/components/layout/Footer.tsx
"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { footerData } from "@data/footer";

export default function Footer() {
  const { companyName, tagline, contact, links } = footerData;
  const hasContact = contact.email || contact.phone || contact.address;

  return (
    <footer
      id="contact"
      className="relative bg-brand-dark border-t border-white/10 pt-16 pb-8 px-6 md:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl text-brand-light mb-3">
              {companyName}
            </h2>
            <div className="h-px w-10 bg-brand-accent mb-4" />
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
              {tagline}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-light mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-muted hover:text-brand-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          {hasContact && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-light mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-brand-muted">
                {contact.email && (
                  <li className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-0.5 text-brand-accent shrink-0" />
                    <a
                      href={`mailto:${contact.email}`}
                      className="hover:text-brand-accent transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 mt-0.5 text-brand-accent shrink-0" />
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="hover:text-brand-accent transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.address && (
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-0.5 text-brand-accent shrink-0" />
                    <span>{contact.address}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-muted">
            &copy; {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-xs text-brand-muted hover:text-brand-accent transition-colors"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </footer>
  );
}