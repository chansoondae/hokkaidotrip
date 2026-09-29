"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isTeamId } from "@/lib/teams";
import { TEAM_STORAGE_KEY } from "@/components/layout/RememberTeam";

// 이전에 본 팀이 있으면 팀 선택 화면을 건너뛴다.
export function RedirectToSavedTeam() {
  const router = useRouter();
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(TEAM_STORAGE_KEY);
    } catch {}
    if (saved && isTeamId(saved)) router.replace(`/${saved}`);
  }, [router]);
  return null;
}
