import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { teamMembers } from "../data/teamData";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { CircularGallery } from "./ui/circular-gallery";

export default function OCTeamStack() {
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const [activeMember, setActiveMember] = useState(teamMembers[0] ?? null);

  useScrollAnimation(sectionRef, "animate-in");

  return (
    <section
      ref={sectionRef}
      className="animate-on-scroll fade-up overflow-hidden px-4 py-16 md:px-6"
      id="Oc-Team"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#b08b5d]/25 bg-[#111111]/78 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#dcb789] shadow-[0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#b08b5d] shadow-[0_0_12px_rgba(176,139,93,0.85)]"></span>
            Organizing Committee
          </div>
          <h2 className="mt-6 text-4xl font-extrabold text-white md:text-5xl">
            Meet the team behind Exposition
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#b8c5d6] md:text-lg">
            A refined coverflow-style showcase for the full organizing committee. Use the
            controls or tap a card to bring each member into focus.
          </p>
        </div>

        <div className="mt-12">
          <div className="relative h-[420px] w-full overflow-hidden md:h-[560px]">
            <CircularGallery
              ref={galleryRef}
              items={teamMembers}
              autoRotateSpeed={4200}
              onActiveChange={setActiveMember}
            />
          </div>
        </div>

        {activeMember && (
          <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center justify-between gap-8 rounded-[1.75rem] border border-[#b08b5d]/14 bg-[#0d0d0d]/70 px-6 py-7 shadow-[0_18px_48px_rgba(0,0,0,0.28)] backdrop-blur-xl md:flex-row md:px-8">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8f96a3]">
                Active Spotlight
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#dcb789]">
                  {activeMember.index}
                </span>
                <h3 className="text-3xl font-extrabold text-white">{activeMember.name}</h3>
                <p className="text-lg font-medium text-[#b08b5d]">{activeMember.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#b08b5d]/22 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dcb789] hover:bg-[#b08b5d]/10"
                onClick={() => galleryRef.current?.prev()}
                aria-label="Previous member"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#b08b5d]/22 bg-transparent text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dcb789] hover:bg-[#b08b5d]/10"
                onClick={() => galleryRef.current?.next()}
                aria-label="Next member"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
