import { DirectionalPlan } from "@/components/illustrations/DirectionalPlan";
import { VastuMandala } from "@/components/illustrations/VastuMandala";
import { ColourExplorer } from "@/components/learning/ColourExplorer";
import { PlanReader } from "@/components/learning/PlanReader";
import { ProductList } from "@/components/shared/ProductList";
import { TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import { listProducts } from "@/data/static-site";

const home = DIRECTIONAL_PLANS.residential!;

function VisitFeature() {
  return (
    <Section tone="ivory">
      <SectionHeading
        title="What is read on the plan"
        description="Every region of a home is considered for its direction and its use. Choose a line to find it on the plan."
      />
      <PlanReader planId="residential" />
    </Section>
  );
}

const orderOfChange = [
  { title: "How a room is used", detail: "Moving an activity costs nothing and can be reversed." },
  { title: "Where things are placed", detail: "Beds, desks, stoves and storage, and the way they face." },
  { title: "Colour and light", detail: "Tones suited to the direction, and better use of daylight." },
  { title: "A traditional remedy", detail: "A strip, yantra or pyramid, only where it is relevant." },
  { title: "Structural change", detail: "Considered last, and only with a qualified engineer." },
];

function DoshFeature() {
  return (
    <>
      <SplitSection
        tone="ivory"
        title="The simplest change comes first"
        description="Remedies are considered in this order, so that nothing larger is suggested than is needed."
      >
        <ol className="border-t border-line">
          {orderOfChange.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[2.5rem_1fr] items-baseline border-b border-line py-5 md:grid-cols-[3.5rem_2fr_3fr]"
            >
              <span className="font-semibold text-brass-deep tabular-nums">{index + 1}</span>
              <h3 className="type-item">{step.title}</h3>
              <p className="text-muted max-md:col-start-2 max-md:mt-1">{step.detail}</p>
            </li>
          ))}
        </ol>
      </SplitSection>
      <Section tone="sand">
        <div className="grid gap-6 md:grid-cols-12 lg:gap-16">
          <h2 className="type-section md:col-span-5">What a Vastu Dosh is, and is not</h2>
          <div className="space-y-4 text-muted md:col-span-7">
            <p className="max-w-[60ch]">
              A dosh is a mismatch between a plan and traditional Vastu guidance: a kitchen in an
              unusual direction, for example, or a crowded centre.
            </p>
            <p className="max-w-[60ch]">
              It is not a prediction and not a cause for fear. Guidance from Natural Vastu does not
              promise particular results, and does not replace medical, legal, financial or
              structural advice.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

function ProductsFeature() {
  return (
    <Section tone="ivory">
      <SectionHeading
        title="Products supplied on enquiry"
        action={<TextLink href="/products">See the full list</TextLink>}
      />
      <ProductList products={listProducts()} />
    </Section>
  );
}

const observations = [
  { title: "Light", detail: "Where the morning sun reaches, and which rooms stay dim." },
  { title: "Air", detail: "How a breeze enters and leaves, and where it stops." },
  { title: "Movement", detail: "The paths people take, and what stands in the way." },
  { title: "Stillness", detail: "Corners that are full, unused or avoided." },
  { title: "Aroma and material", detail: "Natural scents and surfaces, from the practice of Aroma Vastu." },
];

function EnergyFeature() {
  return (
    <Section tone="ivory">
      <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
        <figure className="mx-auto w-full max-w-[560px]">
          <DirectionalPlan plan={home} overlay className="w-full" />
          <figcaption className="type-caption text-muted">
            Morning light in brass, moving air in teal. A teaching diagram of things you can see and
            feel, not a map of measured energy.
          </figcaption>
        </figure>
        <div>
          <h2 className="type-section">What is observed</h2>
          <dl className="mt-6 border-t border-line">
            {observations.map((item) => (
              <div key={item.title} className="border-b border-line py-4 lg:grid lg:grid-cols-[2fr_3fr] lg:gap-6">
                <dt className="font-semibold">{item.title}</dt>
                <dd className="type-small text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

function ColourFeature() {
  return (
    <Section tone="ivory">
      <SectionHeading
        title="Colours by direction"
        description="Choose a direction to see the tones traditionally linked with it."
      />
      <ColourExplorer />
    </Section>
  );
}

function AdvancedFeature() {
  return (
    <Section tone="ivory">
      <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
        <Photo
          src="/images/stone-mandala-ceiling.jpg"
          alt="Concentric carving on an old stone ceiling, set inside a square"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[4/5] md:col-span-6"
        />
        <div className="md:col-span-6">
          <h2 className="type-section max-w-[20ch]">The mandala in finer detail</h2>
          <p className="mt-4 max-w-[54ch] text-muted">
            A standard reading works with eight directions and the centre. Advanced study looks more
            closely: at the 45 Devtas traditionally placed across the 81 parts, and at the Marma
            points where its lines cross.
          </p>
          <p className="mt-4 max-w-[54ch] text-muted">
            This helps when a plan is irregular, or when the obvious change is not possible.
          </p>
          <VastuMandala className="mt-8 w-full max-w-[340px] [--mandala-surface:var(--color-ivory)]" />
        </div>
      </div>
    </Section>
  );
}

const features: Record<string, () => React.ReactNode> = {
  "vastu-visit": VisitFeature,
  "vastu-dosh-nivaran": DoshFeature,
  "vastu-products": ProductsFeature,
  "energy-vastu": EnergyFeature,
  "colour-vastu": ColourFeature,
  "advanced-remedies": AdvancedFeature,
};

/** The section that only this service has: its plan, order of change, products, colours or mandala. */
export function ServiceFeature({ slug }: { slug: string }) {
  const Feature = features[slug];
  return Feature ? <Feature /> : null;
}
