"use client";
import { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { GoogleMapsButton } from "@/components/common/GoogleMapsButton";

interface Props {
  time: string;
  name: string;
  description: string;
  address?: string;
  imagePath?: string;
  mapsUrl?: string;
  isLast: boolean;
}

export function TimelineItem({ time, name, description, address, imagePath, mapsUrl, isLast }: Props) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-sky-600 mt-1 shrink-0" />
        {!isLast && <div className="w-0.5 bg-slate-200 flex-1 mt-1" />}
      </div>
      <div className={`pb-6 flex-1 ${isLast ? "pb-0" : ""}`}>
        {time && (
          <span className="inline-block bg-sky-50 text-sky-700 border border-sky-100 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">
            {time}
          </span>
        )}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
          {imagePath && !imgError && (
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={imagePath}
                alt={name}
                fill
                className="object-cover"
                onError={() => setImgError(true)}
              />
            </div>
          )}
          <div className="p-4 space-y-3">
            <h3 className="font-bold text-base text-slate-900">📍 {name}</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{description}</p>
            {address && (
              <div className="flex items-start gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
            )}
            {mapsUrl && <GoogleMapsButton url={mapsUrl} />}
          </div>
        </div>
      </div>
    </div>
  );
}
