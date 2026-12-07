"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import advisoryLounge from "@/assets/images/private_advisory_lounge_1796656974149.jpg";

interface FormState {
  name: string;
  contact: string;
  property: string;
  areaSqft: string;
  notes: string;
}

const initialForm: FormState = {
  name: "",
  contact: "",
  property: "",
  areaSqft: "",
  notes: "",
};

const DIRECT_EMAIL = "tejas.mehta@analytiq.in";
const DIRECT_PHONE_DISPLAY = "+91 99302 53473";
const DIRECT_PHONE_TEL = "+919930253473";

export default function ConsultationSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedContact = form.contact.trim();

    if (!trimmedName || !trimmedContact) {
      setError("Please provide your name and preferred phone number or email.");
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isPhone = /^[+\d\s()-]{8,}$/.test(trimmedContact);

    if (!isEmail && !isPhone) {
      setError("Please enter a valid email address or telephone number.");
      return;
    }

    setError("");
    setSubmitted(true);
  }

  const mailtoHref = `mailto:${DIRECT_EMAIL}?subject=${encodeURIComponent(
    `AnalytIQ PMC Inquiry — ${form.property || "Luxury Residence"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nContact: ${form.contact}\nLocation: ${form.property || "-"}\nApprox Area: ${form.areaSqft || "-"}\nNotes: ${form.notes || "-"}`
  )}`;

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-[#EDF3F7] dark:bg-[#101C2B] border-t border-[#DCE5EC] dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Big Contact Us Header */}
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <p className="text-sm font-semibold tracking-wide text-[#E87A24] dark:text-[#F28C38] mb-1.5">
            Direct Advisory Desk
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0F1B29] dark:text-white tracking-tight">
            Contact Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Advisory Visual & Direct Contact Details */}
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-white/10 rounded-2xl overflow-hidden shadow-[0_12px_32px_-12px_rgba(15,27,41,0.08)]"
          >
            <div className="group relative h-60 lg:h-64 w-full overflow-hidden">
              <Image
                src={advisoryLounge}
                alt="AnalytIQ Private Project Advisory Boardroom"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>

            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#0F1B29] dark:text-white leading-tight mb-3">
                  Begin With Complete Financial &amp; Execution Clarity
                </h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-6">
                  Engage Tejas Mehta and the AnalytIQ PMC team before contractor
                  tendering or site mobilization to safeguard timelines, BOQ
                  accuracy, and build quality.
                </p>

                {/* Direct Contact Links */}
                <div className="space-y-3 mb-6">
                  <a
                    href={`mailto:${DIRECT_EMAIL}`}
                    className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 hover:border-[#186A97] dark:hover:border-[#8AB0CB] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EDF3F7] dark:bg-[#0A121C] text-[#186A97] dark:text-[#8AB0CB] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-[#64748B] dark:text-slate-400 block">
                        Email
                      </span>
                      <span className="text-sm font-semibold text-[#0F1B29] dark:text-white group-hover:text-[#186A97] dark:group-hover:text-[#8AB0CB] transition-colors break-all">
                        {DIRECT_EMAIL}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`tel:${DIRECT_PHONE_TEL}`}
                    className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 hover:border-[#186A97] dark:hover:border-[#8AB0CB] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EDF3F7] dark:bg-[#0A121C] text-[#E87A24] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-[#64748B] dark:text-slate-400 block">
                        Direct Phone
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#0F1B29] dark:text-white group-hover:text-[#E87A24] transition-colors">
                        {DIRECT_PHONE_DISPLAY}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#DCE5EC] dark:border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#64748B] dark:text-slate-400 block">
                    Typical Engagement
                  </span>
                  <span className="font-semibold text-[#0F1B29] dark:text-white mt-0.5 block">
                    2,500 – 25,000+ Sft
                  </span>
                </div>
                <div>
                  <span className="text-[#64748B] dark:text-slate-400 block">
                    Primary Geography
                  </span>
                  <span className="font-semibold text-[#0F1B29] dark:text-white mt-0.5 block">
                    South Mumbai &amp; Alibaug
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Consultation Inquiry Form */}
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-7 bg-white dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-white/10 rounded-2xl p-8 md:p-10 shadow-[0_12px_32px_-12px_rgba(15,27,41,0.08)] flex flex-col justify-center"
          >
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2 className="w-12 h-12 text-[#186A97] dark:text-[#8AB0CB] mx-auto mb-4" />
                <h3 className="font-serif text-3xl font-semibold text-[#0F1B29] dark:text-white mb-3">
                  Consultation Request Prepared
                </h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-6">
                  Thank you, {form.name}. Your brief for{" "}
                  {form.property || "your residence"} is ready. You can also
                  send it directly via email or call us on{" "}
                  <a
                    href={`tel:${DIRECT_PHONE_TEL}`}
                    className="font-semibold text-[#186A97] dark:text-[#8AB0CB] underline"
                  >
                    {DIRECT_PHONE_DISPLAY}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#186A97] hover:bg-[#125378] dark:bg-[#E87A24] dark:hover:bg-[#d16a18] text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => {
                      setForm(initialForm);
                      setSubmitted(false);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold rounded-lg border border-[#CBD8E3] dark:border-white/15 text-[#0F1B29] dark:text-white hover:border-[#186A97] dark:hover:border-[#8AB0CB] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="mb-2">
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#0F1B29] dark:text-white">
                    Request a Confidential Consultation
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
                    Share your residence details to arrange an initial BOQ and
                    execution review.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      suppressHydrationWarning
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="e.g. Vikramaditya Singhania"
                      className="w-full px-4 py-3 text-sm rounded-lg bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 text-[#0F1B29] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#186A97]/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-contact"
                      className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
                    >
                      Direct Phone or Email
                    </label>
                    <input
                      id="consult-contact"
                      type="text"
                      suppressHydrationWarning
                      value={form.contact}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          contact: e.target.value,
                        }))
                      }
                      placeholder="+91 98XXX XXXXX or name@domain.com"
                      className="w-full px-4 py-3 text-sm rounded-lg bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 text-[#0F1B29] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#186A97]/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="consult-property"
                      className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
                    >
                      Tower / Residence Location
                    </label>
                    <input
                      id="consult-property"
                      type="text"
                      suppressHydrationWarning
                      value={form.property}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          property: e.target.value,
                        }))
                      }
                      placeholder="e.g. Worli Sea Face / Malabar Hill"
                      className="w-full px-4 py-3 text-sm rounded-lg bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 text-[#0F1B29] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#186A97]/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-area"
                      className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
                    >
                      Approximate Area (Sft)
                    </label>
                    <input
                      id="consult-area"
                      type="text"
                      suppressHydrationWarning
                      value={form.areaSqft}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          areaSqft: e.target.value,
                        }))
                      }
                      placeholder="e.g. 5,500 Sft"
                      className="w-full px-4 py-3 text-sm rounded-lg bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 text-[#0F1B29] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#186A97]/50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="consult-notes"
                    className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
                  >
                    Project Stage &amp; Design Architect (Optional)
                  </label>
                  <textarea
                    id="consult-notes"
                    rows={3}
                    suppressHydrationWarning
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Share your target handover timeline, architect, or current stage..."
                    className="w-full px-4 py-3 text-sm rounded-lg bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 text-[#0F1B29] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#186A97]/50 resize-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  suppressHydrationWarning
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#186A97] hover:bg-[#125378] dark:bg-[#E87A24] dark:hover:bg-[#d16a18] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                >
                  <span>Request Private Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
