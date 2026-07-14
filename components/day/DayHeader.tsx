interface Props {
  dayNumber: number;
  date: string;
  weekday: string;
  region: string;
  summary: string;
  weather?: string;
}

export function DayHeader({ dayNumber, date, weekday, region, summary, weather }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="bg-sky-700 text-white text-sm font-bold px-3 py-1 rounded-full">
          {dayNumber}일차
        </span>
        <span className="text-sm text-slate-500">{region}</span>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">{date}</h1>
      <p className="text-slate-400 text-sm">{weekday}</p>
      {weather && (
        <p className="text-sm text-sky-700 bg-sky-50 border border-sky-100 rounded-xl px-3 py-2">{weather}</p>
      )}
      <p className="text-sm text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">{summary}</p>
    </div>
  );
}
