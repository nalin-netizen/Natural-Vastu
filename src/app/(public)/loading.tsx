import { CardGridSkeleton, PageHeroSkeleton } from "@/components/ui/Skeletons";

export default function PublicLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={6} />
    </>
  );
}
