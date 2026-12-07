"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, type Project } from "@data/projects";
import { parseAreaValue } from "@lib/parseArea";
type SortKey = keyof Project;
type SortDirection = "asc" | "desc";

const columns: { key: SortKey; label: string }[] = [
  { key: "srNo", label: "Sr." },
  { key: "clientName", label: "Client" },
  { key: "area", label: "Area" },
  { key: "projectLocation", label: "Project" },
  { key: "designConsultant", label: "Design Consultant" },
];

export default function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("srNo");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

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

    const filtered = q
      ? projectsData.filter(
          (p) =>
            p.clientName.toLowerCase().includes(q) ||
            p.projectLocation.toLowerCase().includes(q) ||
            p.designConsultant.toLowerCase().includes(q)
        )
      : projectsData;

    const sorted = [...filtered].sort((a, b) => {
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

    return sorted;
  }, [query, sortKey, sortDirection]);

  return (
    <section
      id="projects"
      className="relative bg-brand-dark py-24 px-6 md:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="font-serif text-3xl md:text-4xl text-brand-light mb-2">
          Our Projects
        </h2>
        <p className="text-brand-muted mb-8">
          {projectsData.length} luxury interior projects delivered across Mumbai.
        </p>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by client, project, or design consultant..."
            className="w-full md:w-96 bg-brand-card border border-white/10 rounded-lg px-4 py-3
                       text-brand-light placeholder:text-brand-muted
                       focus:outline-none focus:ring-2 focus:ring-brand-accent/50
                       transition-shadow"
          />
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-hidden rounded-xl border border-white/10 shadow-card">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-card">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="px-5 py-4 text-sm font-semibold text-brand-light cursor-pointer
                               select-none hover:text-brand-accent transition-colors"
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.label}
                      {sortKey === col.key && (
                        <span className="text-brand-accent text-xs">
                          {sortDirection === "asc" ? "▲" : "▼"}
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {filteredAndSorted.map((project, i) => (
                  <motion.tr
                    key={project.srNo}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.3) }}
                    className="border-t border-white/5 hover:bg-brand-card/60 transition-colors"
                  >
                    <td className="px-5 py-4 text-brand-muted">{project.srNo}</td>
                    <td className="px-5 py-4 text-brand-light">{project.clientName}</td>
                    <td className="px-5 py-4 text-brand-muted">{project.area}</td>
                    <td className="px-5 py-4 text-brand-light">{project.projectLocation}</td>
                    <td className="px-5 py-4 text-brand-muted">{project.designConsultant}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>

          {filteredAndSorted.length === 0 && (
            <div className="px-5 py-10 text-center text-brand-muted">
              No projects match your search.
            </div>
          )}
        </div>

        {/* Mobile stacked cards */}
        <div className="md:hidden space-y-4">
          <AnimatePresence initial={false}>
            {filteredAndSorted.map((project, i) => (
              <motion.div
                key={project.srNo}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                className="bg-brand-card border border-white/10 rounded-xl p-5 shadow-card"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif text-lg text-brand-light">
                    {project.clientName}
                  </h3>
                  <span className="text-xs text-brand-muted">#{project.srNo}</span>
                </div>
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-brand-muted">Area</dt>
                    <dd className="text-brand-light">{project.area}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-brand-muted">Project</dt>
                    <dd className="text-brand-light text-right">{project.projectLocation}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-brand-muted">Design Consultant</dt>
                    <dd className="text-brand-light text-right">{project.designConsultant}</dd>
                  </div>
                </dl>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredAndSorted.length === 0 && (
            <div className="text-center text-brand-muted py-10">
              No projects match your search.
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}