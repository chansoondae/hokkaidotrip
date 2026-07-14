interface Props {
  breakfast: string;
  lunch: string;
  dinner: string;
}

export function MealInfo({ breakfast, lunch, dinner }: Props) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
      <h3 className="font-bold text-base text-slate-900">식사 정보</h3>
      <div className="space-y-2">
        <div className="flex items-start gap-2 text-sm">
          <span>🌅</span>
          <span className="text-slate-400 w-12 shrink-0">조식</span>
          <span className="font-medium text-slate-800">{breakfast}</span>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <span>🍱</span>
          <span className="text-slate-400 w-12 shrink-0">중식</span>
          <span className="font-medium text-slate-800">{lunch}</span>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <span>🍴</span>
          <span className="text-slate-400 w-12 shrink-0">석식</span>
          <span className="font-medium text-slate-800">{dinner}</span>
        </div>
      </div>
    </div>
  );
}
