interface Props {
  transport: string;
}

export function TransportBadge({ transport }: Props) {
  const isAirplane = transport.includes("KE") || transport.includes("OZ") || transport.includes("7C") || transport.includes("✈");
  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold
      ${isAirplane ? "bg-sky-50 text-sky-700" : "bg-slate-100 text-slate-600"}`}>
      {isAirplane ? "✈️" : "🚌"} {transport}
    </div>
  );
}
