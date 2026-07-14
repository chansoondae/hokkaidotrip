export function HeroBanner() {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-md">
      {/* 배경 그라데이션: 새벽 운해의 딥블루 → 홋카이도 여름 하늘 → 라벤더 */}
      <div className="bg-linear-to-br from-slate-900 via-sky-800 to-violet-700 px-5 pt-6 pb-5">

        {/* 상단 뱃지 */}
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-white/15 backdrop-blur-sm text-white/90 text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
            ⛰️ HOKKAIDO
          </span>
          <span className="bg-violet-400/30 backdrop-blur-sm text-violet-100 text-xs font-semibold px-3 py-1 rounded-full border border-violet-300/30">
            🎨 ART TOUR
          </span>
        </div>

        {/* 메인 타이틀 */}
        <h1 className="text-3xl font-black text-white leading-tight tracking-tight mb-1">
          홋카이도
        </h1>
        <h2 className="text-xl font-bold text-sky-200 mb-3">
          아트 투어 3박 4일
        </h2>

        {/* 날짜 */}
        <div className="flex items-center gap-2 mb-5">
          <span className="text-white/60 text-xs">✈️</span>
          <p className="text-white/80 text-sm font-medium tracking-wide">
            2026. 07. 16 Thu → 07. 19 Sun
          </p>
        </div>

        {/* 구분선 */}
        <div className="border-t border-white/15 mb-4" />

        {/* 태그 */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "운해테라스", emoji: "☁️" },
            { label: "청의호수", emoji: "💎" },
            { label: "비에이", emoji: "🌸" },
            { label: "사계채의언덕", emoji: "🌈" },
            { label: "토마무", emoji: "🏔️" },
            { label: "삿포로", emoji: "🍺" },
            { label: "근대미술관", emoji: "🎨" },
          ].map(({ label, emoji }) => (
            <span
              key={label}
              className="bg-white/10 backdrop-blur-sm text-white/85 text-xs px-2.5 py-1 rounded-lg font-medium border border-white/15"
            >
              {emoji} {label}
            </span>
          ))}
        </div>
      </div>

      {/* 하단 컬러 액센트 바 */}
      <div className="h-1 bg-linear-to-r from-sky-400 via-violet-400 to-indigo-500" />
    </div>
  );
}
