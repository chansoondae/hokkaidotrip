"use client";
import { useRouter } from "next/navigation";
import { useFontSize } from "@/components/FontSizeProvider";
import { FileDown } from "lucide-react";
import { useTeam } from "@/components/layout/useTeam";
import { TEAMS } from "@/lib/teams";

export function TopBar() {
  const router = useRouter();
  const team = useTeam();
  const { step, increase, decrease } = useFontSize();
  const atMin = step === 0;
  const atMax = step === 4;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200 h-14">
      <div className="max-w-lg mx-auto h-full flex items-center justify-between px-4">
        <button
          onClick={() => router.push(team ? `/${team}` : "/")}
          className="flex items-center gap-2 text-lg font-bold text-slate-900"
        >
          ⛰️ 홋카이도 투어
          {team && (
            <span className="bg-sky-100 text-sky-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {TEAMS[team].label}
            </span>
          )}
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={decrease}
            disabled={atMin}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition
              ${atMin ? "text-slate-300" : "text-slate-600 active:bg-slate-100"}`}
            aria-label="글자 작게"
          >
            −
          </button>
          <button
            onClick={increase}
            disabled={atMax}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition
              ${atMax ? "text-slate-300" : "text-slate-600 active:bg-slate-100"}`}
            aria-label="글자 크게"
          >
            +
          </button>
          <button
            onClick={() => window.print()}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 active:bg-slate-100 transition"
            aria-label="PDF 다운로드"
          >
            <FileDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
