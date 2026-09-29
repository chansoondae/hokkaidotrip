import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TEAMS, TEAM_IDS, isTeamId, tripRangeCompact } from "@/lib/teams";
import { RememberTeam } from "@/components/layout/RememberTeam";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM_IDS.map((team) => ({ team }));
}

export async function generateMetadata({ params }: LayoutProps<"/[team]">): Promise<Metadata> {
  const { team } = await params;
  if (!isTeamId(team)) return {};
  return {
    title: `홋카이도 아트 투어 3박4일 · ${TEAMS[team].label}`,
    description: `${tripRangeCompact(team)} 몽트래블 홋카이도 투어 일정표 (${TEAMS[team].label})`,
  };
}

export default async function TeamLayout({ children, params }: LayoutProps<"/[team]">) {
  const { team } = await params;
  if (!isTeamId(team)) notFound();
  return (
    <>
      <RememberTeam team={team} />
      {children}
    </>
  );
}
