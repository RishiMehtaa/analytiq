"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpDown,
  X,
  ChevronRight,
  MapPin,
  Ruler,
  Compass,
  User,
  ShieldCheck,
  Quote,
  ArrowRight,
} from "lucide-react";
import { projectsData, type Project } from "@data/projects";
import { testimonialsData } from "@data/testimonials";
import { parseAreaValue } from "@lib/parseArea";
import { generateProjectDescription } from "@lib/generateDescription";
import { testimonialToSrNo } from "@lib/testimonialLinks";
import towerWorliGlass from "@/assets/images/mumbai_tower_worli_glass_1796660835052.jpg";
import towerModernFacade from "@/assets/images/mumbai_tower_modern_facade_1796660834765.jpg";
import towerSeafaceSkyline from "@/assets/images/mumbai_tower_seaface_skyline_1796660835915.jpg";

type SortKey = keyof Project;
type SortDirection = "asc" | "desc";
type PortfolioFilter = "all" | "large" | "worli" | "south";

const columns: { key: SortKey; label: string }[] = [
  { key: "srNo", label: "Sr." },
  { key: "clientName", label: "Client" },
  { key: "area", label: "Area" },
  { key: "projectLocation", label: "Project" },
  { key: "designConsultant", label: "Design Consultant" },
];

const filterOptions: { key: PortfolioFilter; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "large", label: "10,000+ Sft Estates" },
  { key: "worli", label: "Worli Residences" },
  { key: "south", label: "Malabar Hill & Pedder Rd" },
];

const pmcScopeDeliverables = [
  "Budgeting, BOQ verification & techno-commercial contractor evaluation",
  "Contract terms drafting, vendor negotiations & ongoing bills audit",
  "Weekly site supervision, quality control & material receipt records",
  "Monthly budget reviews, payment tracker & overrun alerts",
];

function getTowerBackdrop(location: string) {
  const lower = location.toLowerCase();
  if (lower.includes("worli") || lower.includes("blu") || lower.includes("360")) {
    return towerWorliGlass;
  }
  if (
    lower.includes("malabar") ||
    lower.includes("pedder") ||
    lower.includes("samudra") ||
    lower.includes("bishop")
  ) {
    return towerSeafaceSkyline;
  }
  return towerModernFacade;
}

function getLinkedTestimonial(srNo: number) {
  const matchEntry = Object.entries(testimonialToSrNo).find(
    ([, mappedSrNo]) => mappedSrNo === srNo
  );
  if (!matchEntry) return null;
  const testimonialId = Number(matchEntry[0]);
  return testimonialsData.find((t) => t.id === testimonialId) ?? null;
}

export default function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("srNo");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  }

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();

    const bySegment = projectsData.filter((p) => {
      if (activeFilter === "large") return parseAreaValue(p.area) >= 10000;
      if (activeFilter === "worli")
        return p.projectLocation.toLowerCase().includes("worli");
      if (activeFilter === "south") {
        const loc = p.projectLocation.toLowerCase();
        return (
          loc.includes("malabar") ||
          loc.includes("pedder") ||
          loc.includes("bkc") ||
          loc.includes("samudra") ||
          loc.includes("bishop")
        );
      }
      return true;
    });

    const filtered = q
      ? bySegment.filter(
          (p) =>
            p.clientName.toLowerCase().includes(q) ||
            p.projectLocation.toLowerCase().includes(q) ||
            p.designConsultant.toLowerCase().includes(q) ||
            p.area.toLowerCase().includes(q) ||
            String(p.srNo).includes(q)
        )
      : bySegment;

    return [...filtered].sort((a, b) => {
      let aVal: string | number = a[sortKey];
      let bVal: string | number = b[sortKey];

      if (sortKey === "area") {
        aVal = parseAreaValue(a.area);
        bVal = parseAreaValue(b.area);
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal).toLowerCase();
      const bStr = String(bVal).toLowerCase();
      if (aStr < bStr) return sortDirection === "asc" ? -1 : 1;
      if (aStr > bStr) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [query, activeFilter, sortKey, sortDirection]);

  const linkedTestimonial = selectedProject
    ? getLinkedTestimonial(selectedProject.srNo)
    : null;

  return (
    <section
      id="projects"
      className="relative bg-[#FAF8F5] dark:bg-[#0A121C] py-20 md:py-24 px-6 md:px-10"
    >
      <motion.div
        initial={{ y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#E87A24] dark:text-[#F28C38] mb-1.5">
              Client Roster &amp; Track Record
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC] mb-2">
              Our Projects
            </h2>
            <p className="text-[#475569] dark:text-slate-400">
              {projectsData.length} luxury interior projects delivered. Click any
              project to inspect full details.
            </p>
          </div>

          {/* Fully Functional Search Input with Clear Button */}
          <div className="w-full md:w-[420px]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                suppressHydrationWarning
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search client, tower, architect, area, or #..."
                aria-label="Search projects"
                className="w-full bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-xl pl-10 pr-10 py-3 text-sm text-[#0F1B29] dark:text-[#F8FAFC] placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#186A97]/50 dark:focus:ring-[#8AB0CB]/50 transition-shadow shadow-sm"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center text-[#64748B] hover:text-[#0F1B29] dark:text-slate-400 dark:hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Filter Tabs + Live Match Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EDF3F7] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-xl w-fit">
            {filterOptions.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-white dark:bg-[#0A121C] text-[#186A97] dark:text-[#8AB0CB] shadow-sm font-semibold"
                      : "text-[#475569] dark:text-slate-400 hover:text-[#0F1B29] dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[#64748B] dark:text-slate-400">
            Showing {filteredAndSorted.length} of {projectsData.length} projects
          </p>
        </div>

        {/* Desktop Clickable Table */}
        <div className="hidden md:block overflow-hidden rounded-2xl border border-[#DCE5EC] dark:border-white/10 bg-white dark:bg-[#142334] shadow-[0_12px_32px_-12px_rgba(15,27,41,0.08)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#EDF3F7]/90 dark:bg-[#0E1826] border-b border-[#DCE5EC] dark:border-white/10">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="px-6 py-4 text-xs font-semibold tracking-wider text-[#186A97] dark:text-[#8AB0CB] cursor-pointer select-none hover:text-[#E87A24] dark:hover:text-[#F28C38] transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {col.label}
                      {sortKey === col.key ? (
                        <span className="text-[#E87A24] text-[10px]">
                          {sortDirection === "asc" ? "▲" : "▼"}
                        </span>
                      ) : (
                        <ArrowUpDown className="w-3 h-3 opacity-40" />
                      )}
                    </span>
                  </th>
                ))}
                <th className="px-4 py-4 w-10" aria-label="Details" />
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.map((project) => (
                <tr
                  key={project.srNo}
                  tabIndex={0}
                  role="button"
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`View project details for ${project.clientName} at ${project.projectLocation}`}
                  className="group cursor-pointer border-t border-[#E5ECF2] dark:border-white/5 hover:bg-[#F1F6FA] dark:hover:bg-[#1A2D42] focus-visible:outline-none focus-visible:bg-[#F1F6FA] dark:focus-visible:bg-[#1A2D42] transition-colors duration-150"
                >
                  <td className="px-6 py-4 font-mono text-xs tabular-nums text-[#64748B] dark:text-slate-400">
                    {String(project.srNo).padStart(2, "0")}
                  </td>
                  <td className="px-6 py-4 font-medium text-[#0F1B29] dark:text-[#F8FAFC] group-hover:text-[#186A97] dark:group-hover:text-[#8AB0CB] transition-colors">
                    {project.clientName}
                  </td>
                  <td className="px-6 py-4 font-mono text-sm tabular-nums text-[#475569] dark:text-slate-300">
                    {project.area}
                  </td>
                  <td className="px-6 py-4 text-[#0F1B29] dark:text-[#F8FAFC]">
                    {project.projectLocation}
                  </td>
                  <td className="px-6 py-4 text-[#475569] dark:text-slate-400">
                    {project.designConsultant}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#E87A24] group-hover:translate-x-0.5 transition-all inline-block" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAndSorted.length === 0 && (
            <div className="px-6 py-12 text-center text-[#64748B] dark:text-slate-400">
              <p className="mb-3">
                No projects match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => {
                  setQuery("");
                  setActiveFilter("all");
                }}
                className="text-sm font-medium text-[#186A97] dark:text-[#8AB0CB] hover:underline"
              >
                Reset search &amp; filters
              </button>
            </div>
          )}
        </div>

        {/* Mobile Clickable Cards */}
        <div className="md:hidden space-y-4">
          {filteredAndSorted.map((project) => (
            <button
              key={project.srNo}
              type="button"
              suppressHydrationWarning
              onClick={() => setSelectedProject(project)}
              className="w-full text-left bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 hover:border-[#186A97] dark:hover:border-[#8AB0CB] rounded-xl p-5 shadow-sm transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-serif text-lg font-semibold text-[#0F1B29] dark:text-[#F8FAFC]">
                  {project.clientName}
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#E87A24] font-semibold">
                  #{String(project.srNo).padStart(2, "0")}
                </span>
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#64748B] dark:text-slate-400">Area</dt>
                  <dd className="font-mono tabular-nums text-[#0F1B29] dark:text-[#F8FAFC]">
                    {project.area}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B] dark:text-slate-400">
                    Project
                  </dt>
                  <dd className="text-[#0F1B29] dark:text-[#F8FAFC] text-right">
                    {project.projectLocation}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#64748B] dark:text-slate-400">
                    Design Consultant
                  </dt>
                  <dd className="text-[#475569] dark:text-slate-300 text-right">
                    {project.designConsultant}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 pt-3 border-t border-[#E5ECF2] dark:border-white/10 text-xs font-semibold text-[#186A97] dark:text-[#8AB0CB] flex items-center justify-between">
                <span>View project details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </button>
          ))}

          {filteredAndSorted.length === 0 && (
            <div className="text-center text-[#64748B] dark:text-slate-400 py-10">
              <p className="mb-3">No projects match your search.</p>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => {
                  setQuery("");
                  setActiveFilter("all");
                }}
                className="text-sm font-medium text-[#186A97] dark:text-[#8AB0CB] hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[1300] bg-[#0F1B29]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-white/15 rounded-2xl overflow-hidden shadow-2xl my-auto"
            >
              {/* Privacy-Safe Tower Exterior Banner */}
              <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#142334]">
                <Image
                  src={getTowerBackdrop(selectedProject.projectLocation)}
                  alt={`${selectedProject.projectLocation} architectural exterior`}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A121C]/90 via-[#0A121C]/35 to-transparent" />

                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/45 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <p className="font-mono text-xs text-[#F28C38] font-semibold">
                    PROJECT #{String(selectedProject.srNo).padStart(2, "0")}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5"
                  >
                    {selectedProject.clientName}
                  </h3>
                </div>
              </div>

              {/* Project Metadata & PMC Scope */}
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                  {generateProjectDescription(selectedProject)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10">
                    <span className="text-xs text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-[#186A97] dark:text-[#8AB0CB]" />
                      Carpet Area
                    </span>
                    <span className="font-mono text-base font-semibold tabular-nums text-[#0F1B29] dark:text-white mt-1 block">
                      {selectedProject.area}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10">
                    <span className="text-xs text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#E87A24]" />
                      Location
                    </span>
                    <span className="text-sm font-semibold text-[#0F1B29] dark:text-white mt-1 block">
                      {selectedProject.projectLocation}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10">
                    <span className="text-xs text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#186A97] dark:text-[#8AB0CB]" />
                      Design Consultant
                    </span>
                    <span className="text-sm font-semibold text-[#0F1B29] dark:text-white mt-1 block">
                      {selectedProject.designConsultant}
                    </span>
                  </div>
                </div>

                {/* Standard PMC Governance Scope */}
                <div className="pt-4 border-t border-[#E5ECF2] dark:border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#186A97] dark:text-[#8AB0CB] mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    AnalytIQ PMC Mandate &amp; Governance
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pmcScopeDeliverables.map((item) => (
                      <li
                        key={item}
                        className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 flex items-start gap-2"
                      >
                        <span className="text-[#E87A24] font-semibold">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Linked Client Testimonial if available */}
                {linkedTestimonial && (
                  <div className="p-4 rounded-xl bg-[#EDF3F7] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#186A97] dark:text-[#8AB0CB] mb-2">
                      <Quote className="w-3.5 h-3.5 text-[#E87A24]" />
                      <span>Client Endorsement</span>
                      {linkedTestimonial.author && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#0F1B29] dark:text-white">
                            <User className="w-3 h-3" />
                            {linkedTestimonial.author}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="font-serif italic text-sm sm:text-base text-[#0F1B29] dark:text-slate-200 leading-relaxed">
                      “{linkedTestimonial.quote}”
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <a
                    href="#map"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#186A97] dark:text-[#8AB0CB] hover:underline"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Explore South Mumbai Map</span>
                  </a>

                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#186A97] hover:bg-[#125378] dark:bg-[#E87A24] dark:hover:bg-[#d16a18] rounded-lg transition-colors"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}