import { HeroBanner } from "@/components/home/HeroBanner";
import { TourSummaryCard } from "@/components/home/TourSummaryCard";
import { InclusionAccordion } from "@/components/home/InclusionAccordion";
import { ContactCTA } from "@/components/home/ContactCTA";
import { isTeamId } from "@/lib/teams";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: PageProps<"/[team]">) {
  const { team } = await params;
  if (!isTeamId(team)) notFound();
  return (
    <div className="space-y-6 px-4 py-6">
      <HeroBanner team={team} />
      <TourSummaryCard team={team} />
      <InclusionAccordion />
      <ContactCTA />
    </div>
  );
}
