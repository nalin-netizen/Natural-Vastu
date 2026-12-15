import { CardGridSkeleton, PageHeroSkeleton } from "@/components/ui/Skeletons";

export default function InsightsLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={3} />
    </>
  );
}
