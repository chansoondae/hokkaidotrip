import Link from "next/link";
import { TEAMS, TEAM_IDS, tripRange } from "@/lib/teams";
import { RedirectToSavedTeam } from "@/components/layout/RedirectToSavedTeam";

export default function TeamSelectPage() {
  return (
    <div className="space-y-6 px-4 py-6">
      <RedirectToSavedTeam />
      <div className="rounded-2xl overflow-hidden shadow-md bg-linear-to-br from-slate-900 via-sky-800 to-violet-700 px-5 py-6">
        <h1 className="text-3xl font-black text-white leading-tight tracking-tight mb-1">홋카이도</h1>
        <h2 className="text-xl font-bold text-sky-200 mb-3">아트 투어 3박 4일</h2>
        <p className="text-white/80 text-sm">참가하시는 팀을 선택해 주세요.</p>
      </div>

      <div className="space-y-3">
        {TEAM_IDS.map((id) => (
          <Link
            key={id}
            href={`/${id}`}
            className="flex items-center justify-between bg-white rounded-2xl p-5 shadow-sm border border-slate-100 active:scale-[0.98] transition-transform"
          >
            <div>
              <p className="text-lg font-bold text-slate-900">{TEAMS[id].label}</p>
              <p className="text-sm text-slate-500">{tripRange(id)}</p>
            </div>
            <span className="text-sky-600 text-xl">›</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
