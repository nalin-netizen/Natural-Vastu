import { CardGridSkeleton, PageHeroSkeleton } from "@/components/ui/Skeletons";

export default function ServicesLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={6} />
    </>
  );
}
