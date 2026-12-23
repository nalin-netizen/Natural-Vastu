import { Block, Lines, Repeat, type LineCount } from "@/components/loading/Skeleton";
import { Container, Section } from "@/components/ui/Layout";
import { cn } from "@/lib/utils";

/*
 * Skeletons for the first screen or so of each page, built on the same grid as the pages.
 * Line counts are [phone, wide] and follow the current copy. When a page's hero or opening
 * section changes shape, update its entry here.
 */

function Actions({ count = 2, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      {Array.from({ length: count }, (_, index) => (
        <Block key={index} className="h-12 w-full sm:w-44" />
      ))}
    </div>
  );
}

const Crumbs = () => (
  <div className="type-caption flex h-6 items-center">
    <Block className="h-[0.7em] w-32" />
  </div>
);

function CompactHeroSkeleton({
  title = 1,
  text,
  action = false,
}: {
  title?: LineCount;
  text: LineCount;
  action?: boolean;
}) {
  return (
    <section data-tone="ivory" className="bg-ivory">
      <Container className="pt-5 pb-10 lg:pt-6 lg:pb-14">
        <Crumbs />
        <div className="mt-8 lg:mt-10">
          <Lines count={title} className="type-page max-w-[24ch]" />
          <Lines count={text} className="mt-4 max-w-[60ch] md:text-[1.0625rem]" />
          {action && <Actions count={1} className="mt-6" />}
        </div>
      </Container>
    </section>
  );
}

function EditorialHeroSkeleton({
  title = 2,
  text,
  actions = 1,
  caption,
}: {
  title?: LineCount;
  text: LineCount;
  actions?: number;
  caption?: LineCount;
}) {
  return (
    <section data-tone="ivory" className="bg-ivory">
      <Container className="pt-5 pb-12 lg:pt-6 lg:pb-16">
        <Crumbs />
        <div className="mt-8 grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-6 lg:col-span-7">
            <Lines count={title} className="type-page max-w-[18ch]" />
            <Lines count={text} className="mt-4 max-w-[52ch] md:text-[1.0625rem]" />
            {actions > 0 && <Actions count={actions} className="mt-6" />}
          </div>
          <div className="md:col-span-6 lg:col-span-5">
            <Block className="aspect-[4/3] md:aspect-square" />
            {caption && <Lines count={caption} className="type-caption mt-3" />}
          </div>
        </div>
      </Container>
    </section>
  );
}

const Heading = () => (
  <div className="mb-8 lg:mb-10">
    <Lines className="type-section max-w-[16ch]" />
    <Lines className="mt-3 max-w-[48ch]" />
  </div>
);

function Rows({ count, className }: { count: number; className?: string }) {
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      <Repeat count={count}>
        <div className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[2fr_3fr]">
          <Lines className="w-3/5" />
          <Lines count={2} className="type-small" />
        </div>
      </Repeat>
    </div>
  );
}

/** The four contact inputs, a longer answer and the button, as in every enquiry form. */
const FormPanel = () => (
  <div className="rounded-base bg-ivory p-5 md:p-8 lg:p-10">
    <Lines className="type-sub mb-8 max-w-[12ch]" />
    <div className="grid gap-6 sm:grid-cols-2">
      <Repeat count={4}>
        <Lines className="w-24 text-sm" />
        <Block className="mt-2 h-12" />
      </Repeat>
    </div>
    <Block className="mt-6 h-36" />
    <Block className="mt-6 h-12 w-full sm:w-40" />
  </div>
);

const FilterControls = () => (
  <div className="mb-8 flex flex-col gap-4 md:flex-row md:justify-between lg:mb-10">
    <div className="flex flex-wrap gap-2">
      {["w-28", "w-24", "w-32", "w-28"].map((width, index) => (
        <Block key={index} className={cn("h-11", width)} />
      ))}
    </div>
    <Block className="h-11 w-full md:w-72" />
  </div>
);

const TwoColumns = ({ children }: { children: React.ReactNode }) => (
  <Section>
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">{children}</div>
  </Section>
);

const FounderColumns = ({ className, children }: { className?: string; children?: React.ReactNode }) => (
  <div className={cn("grid items-center gap-8 md:grid-cols-12 lg:gap-16", className)}>
    <Block className="aspect-[4/5] md:col-span-5" />
    <div className="md:col-span-7">
      <Lines className="type-section max-w-[12ch]" />
      <Lines className="mt-2 max-w-[28ch]" />
      <Lines count={3} className="type-sub mt-6 max-w-[40ch]" />
      {children ?? <Lines count={[9, 5]} className="mt-6 max-w-[60ch]" />}
    </div>
  </div>
);

/** The plan drawing: a square of nine rooms. */
const PlanBlock = ({ className }: { className?: string }) => (
  <div className={cn("aspect-square w-full p-[13%]", className)}>
    <div className="grid size-full grid-cols-3 gap-0.5">
      {Array.from({ length: 9 }, (_, index) => (
        <Block key={index} className="rounded-none" />
      ))}
    </div>
  </div>
);

const Home = () => (
  <>
    <section className="overflow-hidden bg-ivory">
      <Container className="grid items-center gap-x-10 gap-y-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-y-7 lg:py-12 xl:py-14">
        <div className="lg:col-span-6 lg:self-end">
          <Lines className="eyebrow mb-5 w-56" />
          <Lines count={2} className="type-hero max-w-[11ch]" />
          <Lines count={[3, 2]} className="mt-5 max-w-[44ch] md:text-[1.0625rem]" />
          <Actions className="mt-8" />
        </div>
        <div className="mx-auto aspect-square w-full max-w-[620px] p-[4.7%] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <div className="size-full rounded-full border border-line p-[16.3%]">
            <Block className="size-full rounded-full" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[620px] border-t border-line pt-5 max-lg:-mt-4 lg:col-span-6 lg:mx-0 lg:max-w-[30rem] lg:self-start">
          <Lines className="type-caption w-48" />
          <Lines className="type-item mt-4 w-40" />
          <Lines count={2} className="mt-1" />
        </div>
      </Container>
    </section>
    <section className="border-y border-line bg-white">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        <Repeat count={4}>
          <Lines className="w-24 pt-5 lg:pt-7" />
          <Lines className="type-small w-36 pb-5 lg:pb-7" />
        </Repeat>
      </Container>
    </section>
  </>
);

const Services = () => (
  <>
    <section data-tone="teal" className="bg-teal-deep [--color-skeleton:rgb(255_255_255/0.14)]">
      <Container className="flex flex-col justify-between pt-5 pb-12 md:min-h-[460px] lg:min-h-[540px] lg:pt-6 lg:pb-16">
        <Crumbs />
        <div className="mt-16 max-w-[640px]">
          <Lines count={2} className="type-page" />
          <Lines count={3} className="mt-4 max-w-[52ch] md:text-[1.0625rem]" />
          <Actions className="mt-6" />
        </div>
      </Container>
    </section>
    <Section>
      <Heading />
      <div className="divide-y divide-line border-y border-line">
        <Repeat count={3}>
          <div className="grid gap-x-10 gap-y-5 py-7 md:grid-cols-12 md:items-center">
            <Block className="aspect-[4/3] md:order-last md:col-span-3 md:aspect-square" />
            <Lines className="type-sub max-w-[14ch] md:col-span-4" />
            <Lines count={3} className="type-small md:col-span-5" />
          </div>
        </Repeat>
      </div>
    </Section>
  </>
);

const ServiceDetail = () => (
  <>
    <EditorialHeroSkeleton title={1} text={[4, 3]} actions={2} />
    <Section>
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Lines className="type-section max-w-[16ch]" />
          <div className="mt-8 divide-y divide-line border-y border-line">
            <Repeat count={4}>
              <Lines count={[2, 1]} className="py-5" />
            </Repeat>
          </div>
        </div>
        <div className="lg:col-span-5">
          <Lines className="type-sub max-w-[12ch]" />
          <Lines count={3} className="mt-3" />
          <Lines className="type-sub mt-10 max-w-[14ch]" />
          <Lines count={5} className="mt-3" />
        </div>
      </div>
    </Section>
  </>
);

const Products = () => (
  <>
    <EditorialHeroSkeleton text={[3, 2]} actions={2} caption={[2, 1]} />
    <Section>
      <Heading />
      <FilterControls />
      <div className="grid border-y border-line max-md:divide-y max-md:divide-line md:grid-cols-3 md:divide-x md:divide-line">
        <Repeat count={3}>
          <div className="py-6 md:px-6 md:py-8 lg:px-8">
            <Lines className="type-caption w-20" />
            <Lines className="type-item mt-1" />
            <Lines count={3} className="type-small mt-2 mb-6" />
            <Lines className="w-28 text-sm" />
          </div>
        </Repeat>
      </div>
    </Section>
  </>
);

const DetailWithForm = () => (
  <TwoColumns>
    <div className="lg:col-span-6">
      <Lines className="type-sub max-w-[20ch]" />
      <Lines count={4} className="mt-3" />
      <Rows count={4} className="mt-6" />
    </div>
    <div className="lg:col-span-6">
      <FormPanel />
    </div>
  </TwoColumns>
);

const Insights = () => (
  <>
    <CompactHeroSkeleton title={2} text={[3, 2]} />
    <Section>
      <FilterControls />
      <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-16">
        <Block className="aspect-[3/2] md:col-span-7 lg:aspect-[16/10]" />
        <div className="md:col-span-5">
          <Lines className="type-caption w-40" />
          <Lines count={2} className="type-section mt-2" />
          <Lines count={3} className="mt-3" />
        </div>
      </div>
    </Section>
  </>
);

const Article = () => (
  <>
    <div className="bg-ivory">
      <Container className="pt-5 pb-10 lg:pt-6 lg:pb-14">
        <Crumbs />
        <div className="mx-auto mt-8 max-w-[720px] lg:mt-10">
          <Lines className="eyebrow w-32" />
          <Lines count={2} className="type-page mt-2" />
          <Lines count={[4, 2]} className="mt-4 md:text-[1.0625rem]" />
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
            <Lines className="type-caption w-56" />
            <Block className="h-11 w-36" />
          </div>
        </div>
      </Container>
    </div>
    <div className="bg-white">
      <Container className="py-10 lg:py-16">
        <Block className="mx-auto aspect-[3/2] max-w-[960px] md:aspect-[16/9]" />
        <Lines count={6} className="mx-auto mt-10 max-w-[720px] text-[1.0625rem] leading-[1.7] lg:mt-12" />
      </Container>
    </div>
  </>
);

const pages: Record<string, () => React.ReactNode> = {
  "/": Home,
  "/services": Services,
  "/products": Products,
  "/insights": Insights,
  "/about": () => (
    <>
      <EditorialHeroSkeleton text={[4, 2]} actions={2} caption={[2, 1]} />
      <Section>
        <FounderColumns />
      </Section>
    </>
  ),
  "/about/ajay-gaurh": () => (
    <section className="bg-white">
      <Container className="pt-5 pb-12 lg:pt-6 lg:pb-20">
        <Crumbs />
        <FounderColumns className="mt-8">
          <div className="mt-8 max-w-xl divide-y divide-line border-y border-line">
            <Repeat count={5}>
              <Lines count={[2, 1]} className="type-small py-3.5" />
            </Repeat>
          </div>
          <Actions className="mt-8" />
        </FounderColumns>
      </Container>
    </section>
  ),
  "/astrology": () => (
    <>
      <EditorialHeroSkeleton title={[2, 1]} text={[3, 2]} caption={[2, 1]} />
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
          <Block className="aspect-square w-full max-w-[440px] md:col-span-5" />
          <div className="md:col-span-7">
            <Lines className="type-section mb-6 max-w-[16ch]" />
            <Rows count={4} />
          </div>
        </div>
      </Section>
    </>
  ),
  "/case-studies": () => (
    <>
      <CompactHeroSkeleton title={[3, 2]} text={[4, 2]} />
      <Section>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-16">
          <PlanBlock className="max-w-[460px]" />
          <PlanBlock className="max-w-[460px]" />
        </div>
      </Section>
    </>
  ),
  "/courses": () => (
    <>
      <EditorialHeroSkeleton text={[4, 2]} actions={2} caption={[2, 1]} />
      <Section>
        <Heading />
        <Rows count={5} />
      </Section>
    </>
  ),
  "/contact": () => (
    <>
      <CompactHeroSkeleton title={[2, 1]} text={[2, 1]} />
      <TwoColumns>
        <div className="lg:col-span-4">
          <Lines className="type-sub mb-6 max-w-[10ch]" />
          <Rows count={3} />
        </div>
        <div className="lg:col-span-8">
          <FormPanel />
        </div>
      </TwoColumns>
    </>
  ),
  "/faq": () => (
    <>
      <CompactHeroSkeleton title={[2, 1]} text={[3, 2]} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Lines count={2} className="type-section max-w-[18ch] lg:col-span-4" />
          <Rows count={6} className="lg:col-span-8" />
        </div>
      </Section>
    </>
  ),
  "/book-consultation": () => (
    <>
      <CompactHeroSkeleton text={[3, 2]} />
      <TwoColumns>
        <div className="lg:col-span-8">
          <FormPanel />
        </div>
        <div className="lg:col-span-4">
          <Lines className="type-item mb-4" />
          <Rows count={3} />
        </div>
      </TwoColumns>
    </>
  ),
};

const details: [prefix: string, page: () => React.ReactNode][] = [
  ["/services/", ServiceDetail],
  [
    "/spaces/",
    () => (
      <>
        <CompactHeroSkeleton text={[3, 2]} action />
        <Section>
          <Heading />
          <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-16">
            <PlanBlock className="mx-auto max-w-[560px]" />
            <div className="divide-y divide-line border-y border-line">
              <Repeat count={9}>
                <Lines className="py-4" />
              </Repeat>
            </div>
          </div>
        </Section>
      </>
    ),
  ],
  [
    "/products/",
    () => (
      <>
        <CompactHeroSkeleton title={[2, 1]} text={[2, 1]} />
        <DetailWithForm />
      </>
    ),
  ],
  [
    "/courses/",
    () => (
      <>
        <EditorialHeroSkeleton text={[3, 2]} caption={[2, 1]} />
        <DetailWithForm />
      </>
    ),
  ],
  ["/insights/", Article],
];

/** Legal pages: a short header above ruled rows. */
const TextPage = () => (
  <>
    <CompactHeroSkeleton text={[2, 1]} />
    <Section>
      <Rows count={5} />
    </Section>
  </>
);

export function RouteSkeleton({ path }: { path: string }) {
  const Page = pages[path] ?? details.find(([prefix]) => path.startsWith(prefix))?.[1] ?? TextPage;
  return (
    <div className="skeleton min-h-dvh" data-skeleton={path} aria-hidden="true">
      <Page />
    </div>
  );
}
