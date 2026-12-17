"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiTerminal,
  FiGlobe,
  FiMessageSquare,
  FiArrowUpRight,
  FiCheck,
  FiBookOpen,
} from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  const isRustChat = project.id === "rust-react-chat";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.12 }}
      viewport={{ once: true }}
      className="rounded-xl bg-surface-container/60 backdrop-blur-md border border-outline-variant/30 p-space-lg flex flex-col justify-between hover:border-primary/40 transition-all group"
    >
      <div className="flex flex-col gap-space-md">
        {/* Monospace Serial Header */}
        <div className="flex items-center justify-between text-label-mono-sm font-label-mono-sm text-outline">
          <span className="text-primary font-semibold">{project.serial}</span>
          {isRustChat ? (
            <FiTerminal className="w-[18px] h-[18px] text-outline group-hover:text-primary transition-colors" />
          ) : (
            <FiGlobe className="w-[18px] h-[18px] text-outline group-hover:text-primary transition-colors" />
          )}
        </div>

        {/* Synthetic Engineering UI Mockup Window */}
        {isRustChat ? (
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/30 overflow-hidden shadow-inner">
            {/* Window Chrome */}
            <div className="bg-surface-container-low px-3 py-2 border-b border-outline-variant/20 flex items-center justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60 shrink-0"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60 shrink-0"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60 shrink-0"></span>
                <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant/80 ml-2 truncate">
                  RustPulse // ws://localhost:8080/ws
                </span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-label-mono-sm bg-tertiary/10 text-tertiary border border-tertiary/30 shrink-0">
                Connected • 3 Online
              </span>
            </div>
            {/* Mock WebSocket Chat Stream */}
            <div className="p-4 flex flex-col gap-2.5 font-code-inline text-body-sm">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
                <div className="flex items-center gap-2 text-on-surface font-semibold">
                  <FiMessageSquare className="text-primary w-4 h-4 shrink-0" />
                  <span className="truncate">tokio::sync::broadcast</span>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-surface-variant text-[11px] text-tertiary">
                  &lt;1ms fan-out
                </span>
              </div>
              <div className="space-y-1.5 text-on-surface-variant/90 text-xs">
                <p>
                  <span className="text-tertiary">@alex:</span> Axum WebSocket
                  server is live on :8080!
                </p>
                <p>
                  <span className="text-primary">@koray:</span> Broadcast
                  channel delivering frames with zero lock contention.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/30 overflow-hidden shadow-inner">
            {/* Window Chrome */}
            <div className="bg-surface-container-low px-3 py-2 border-b border-outline-variant/20 flex items-center justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60 shrink-0"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60 shrink-0"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-outline-variant/60 shrink-0"></span>
                <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant/80 ml-2 truncate">
                  korayozdemir.dev // Next.js 15 App Router
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-tertiary font-label-mono-sm text-[10px] shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-tertiary animate-ping"></span>
                <span>13/13 SSG</span>
              </div>
            </div>
            {/* Mock Architecture Telemetry */}
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-code-inline text-body-sm">
              <div className="p-2.5 rounded bg-surface-container-low border border-outline-variant/20 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] text-tertiary">
                  <span>CONTENT // SSG</span>
                  <FiCheck className="w-3.5 h-3.5" />
                </div>
                <span className="text-on-surface font-medium text-xs">
                  Markdown Blog Engine
                </span>
                <span className="text-[10px] text-outline">
                  gray-matter + JSON-LD SEO
                </span>
              </div>
              <div className="p-2.5 rounded bg-surface-container-low border border-primary/30 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] text-primary">
                  <span>API // ROUTE</span>
                  <FiCheck className="w-3.5 h-3.5" />
                </div>
                <span className="text-on-surface font-medium text-xs">
                  POST /api/contact
                </span>
                <span className="text-[10px] text-outline">
                  Server validation + Resend
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Title & Description */}
        <div className="flex flex-col gap-1.5">
          <h3 className="font-headline-md text-headline-md text-on-surface">
            {project.name}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom: Tech Stack Chips & Actions */}
      <div className="pt-space-md mt-space-md border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex flex-wrap gap-1.5 font-label-mono-sm text-label-mono-sm">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface-variant border border-outline-variant/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {project.blogUrl && (
            <Link
              className="inline-flex items-center gap-1.5 text-tertiary hover:text-tertiary/80 font-code-inline text-code-inline font-medium"
              href={project.blogUrl}
            >
              <FiBookOpen className="w-4 h-4" />
              <span>Read Article</span>
            </Link>
          )}
          <a
            className="inline-flex items-center gap-1.5 text-primary hover:text-primary-container font-code-inline text-code-inline font-medium group/link"
            href={project.github}
            rel="noreferrer"
            target="_blank"
          >
            <span>View on GitHub</span>
            <FiArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
