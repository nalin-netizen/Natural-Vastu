import { CardGridSkeleton, PageHeroSkeleton } from "@/components/ui/Skeletons";

export default function ProductsLoading() {
  return (
    <>
      <PageHeroSkeleton />
      <CardGridSkeleton count={6} />
    </>
  );
}
