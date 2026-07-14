const included = ["숙박 3박 (호시노 리조트 토마무 2박 · 삿포로 호텔 바이 그랑벨 1박)", "전용버스", "여행자보험", "포함 식사", "TAX 포함"];
const excluded = ["국제 항공권", "1일차 중식", "개인 쇼핑비", "매너팁"];

function Section({ title, items, type }: { title: string; items: string[]; type: "included" | "excluded" }) {
  return (
    <div>
      <h3 className={`font-semibold text-sm mb-2 ${type === "included" ? "text-emerald-600" : "text-red-500"}`}>{title}</h3>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
            <span>{type === "included" ? "✅" : "❌"}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InclusionAccordion() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-4">
      <h2 className="font-bold text-lg text-slate-900">포함/불포함 사항</h2>
      <Section title="✅ 포함" items={included} type="included" />
      <div className="border-t border-slate-100" />
      <Section title="❌ 불포함" items={excluded} type="excluded" />
    </div>
  );
}
