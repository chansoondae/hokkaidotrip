"use client";
import { useParams } from "next/navigation";
import { isTeamId, type TeamId } from "@/lib/teams";

// 현재 URL의 팀 (팀 선택 화면에서는 null)
export function useTeam(): TeamId | null {
  const { team } = useParams<{ team?: string }>();
  return team && isTeamId(team) ? team : null;
}
