"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SwitchJournalCardPreview from "@/components/SwitchJournalCardPreview";
import type { Project } from "@/app/data";

type BentoVideoCardProps = {
  project: Project;
};

export default function BentoVideoCard({ project }: BentoVideoCardProps) {
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !project.videoSrc) return;

    const markReady = () => {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        setVideoReady(true);
      }
    };

    markReady();
    video.addEventListener("canplay", markReady);
    return () => video.removeEventListener("canplay", markReady);
  }, [project.videoSrc]);
  const invertFallback =
    project.imagePath === "/foodshare.png" &&
    Boolean(project.videoSrc) &&
    !videoReady;
  const isFoodShareHero = project.slug === "foodshare";
  const isSwitchJournal = project.id === "switch-journal";
  const isErgoClick = project.id === "ergoclick";
  const isPreview = !project.slug;
  const mediaClassName = `absolute inset-0 h-full w-full object-cover object-center${
    isPreview
      ? ""
      : " transition-transform duration-700 ease-out group-hover:scale-105"
  }${invertFallback ? " invert" : ""}${
    isErgoClick ? " brightness-95 contrast-105" : ""
  }`;

  const card = (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090D16]${
        isPreview
          ? " cursor-default"
          : " transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
      }`}
    >
      <div
        className={
          isFoodShareHero
            ? "relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#111114] md:aspect-auto md:h-[300px]"
            : "relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-black md:aspect-video"
        }
      >
        {isFoodShareHero ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[#111114]">
            <Image
              src={project.imagePath}
              alt="FoodShare monogram logo"
              width={1080}
              height={1080}
              priority
              sizes="(min-width: 768px) 40vw, 72vw"
              className="h-[72%] w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105 md:h-[86%]"
            />
          </div>
        ) : isSwitchJournal ? (
          <SwitchJournalCardPreview />
        ) : (
          <>
            <Image
              src={project.imagePath}
              alt={project.title}
              fill
              className={mediaClassName}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            {project.videoSrc ? (
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                poster={project.imagePath}
                src={project.videoSrc}
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                aria-hidden
                className={
                  videoReady
                    ? mediaClassName
                    : "pointer-events-none absolute h-px w-px opacity-0"
                }
              />
            ) : null}
            {isErgoClick ? (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_58%_62%,transparent_46%,rgba(0,0,0,0.38)_100%)]"
              />
            ) : null}
          </>
        )}
        {isPreview ? (
          <span className="absolute right-4 top-4 z-20 rounded-full border border-zinc-700/70 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-sm">
            Hardware R&amp;D · Preview
          </span>
        ) : null}
      </div>

      <div className="z-10 flex flex-col gap-3 p-4 md:p-6">
        <h2 className="text-lg font-medium tracking-tight text-white md:text-xl">
          {project.title}
        </h2>
        <p className="text-sm text-gray-400">{project.role}</p>
        <p
          className={`text-sm leading-relaxed text-gray-300${
            isErgoClick ? "" : " line-clamp-2"
          }`}
        >
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium whitespace-nowrap text-white"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );

  if (!project.slug) {
    return card;
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {card}
    </Link>
  );
}
