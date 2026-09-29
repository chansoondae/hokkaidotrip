import { Calendar, User, Hotel, Plane } from "lucide-react";
import { TEAMS, TRIP_DAYS, getTripDay, slashDate, tripRangeCompact, type TeamId } from "@/lib/teams";

const getItems = (team: TeamId) => [
  { icon: Calendar, label: "기간", value: `${tripRangeCompact(team)} (3박 4일) · ${TEAMS[team].label}` },
  { icon: Plane, label: "출국", value: `KE  인천 → 신치토세  ${slashDate(getTripDay(team, 1))}  10:05 → 12:50` },
  { icon: Plane, label: "귀국", value: `KE  신치토세 → 인천  ${slashDate(getTripDay(team, TRIP_DAYS))}  14:05 → 17:05` },
  { icon: User, label: "가이드", value: "권희수 010-2637-3411" },
  { icon: User, label: "인솔자", value: "임길원 010-4722-5319" },
  { icon: Hotel, label: "숙소", value: "호시노 리조트 토마무 (2박) · 삿포로 호텔 바이 그랑벨 (1박)" },
];

export function TourSummaryCard({ team }: { team: TeamId }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
      <h2 className="text-lg font-bold text-slate-900">투어 요약</h2>
      {getItems(team).map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-start gap-3">
          <Icon className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
          <div>
            <span className="text-xs text-slate-400">{label}</span>
            <p className="text-sm font-medium text-slate-800">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
