// src/components/sections/TeamSection.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { teamData, type TeamMember } from "@data/team";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: Math.min(index * 0.08, 0.4) }}
      className="group bg-brand-card border border-white/10 rounded-xl overflow-hidden shadow-card
                 hover:shadow-glow hover:border-brand-accent/30 transition-all duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-dark">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-5xl text-brand-accent/70">
              {getInitials(member.name)}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-card to-transparent" />
      </div>

      <div className="p-5 text-center">
        <h3 className="font-serif text-lg text-brand-light">{member.name}</h3>
        <div className="mx-auto my-2 h-px w-8 bg-brand-accent transition-all duration-300 group-hover:w-16" />
        <p className="text-sm text-brand-muted">{member.designation}</p>
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  if (teamData.length === 0) return null;

  return (
    <section id="team" className="relative bg-brand-dark py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-brand-light mb-2">
            Meet the Team
          </h2>
          <p className="text-brand-muted">The people behind every project we deliver.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamData.map((member, i) => (
            <TeamCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}