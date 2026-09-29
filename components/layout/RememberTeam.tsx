"use client";
import { useEffect } from "react";
import type { TeamId } from "@/lib/teams";

export const TEAM_STORAGE_KEY = "hokkaido-team";

// 마지막으로 본 팀을 기억해 두었다가 첫 화면(/)에서 바로 이동한다.
export function RememberTeam({ team }: { team: TeamId }) {
  useEffect(() => {
    try {
      localStorage.setItem(TEAM_STORAGE_KEY, team);
    } catch {}
  }, [team]);
  return null;
}
