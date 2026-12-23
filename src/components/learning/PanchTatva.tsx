import { ElementSymbol } from "@/components/illustrations/ElementSymbol";
import { LoadingImage } from "@/components/ui/LoadingImage";
import { FIVE_ELEMENTS } from "@/data/elements";

/** The five elements as natural photographs: side by side from 768px, stacked bands on phones. */
export function PanchTatva() {
  return (
    <ul className="grid gap-px md:grid-cols-5 md:gap-3 lg:gap-4">
      {FIVE_ELEMENTS.map((element) => (
        <li
          key={element.name}
          className="max-md:grid max-md:grid-cols-[2fr_3fr] max-md:items-center max-md:gap-5 max-md:border-b max-md:border-line max-md:py-3"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-skeleton md:aspect-[3/5]">
            <LoadingImage
              src={element.image}
              alt={element.alt}
              fill
              sizes="(min-width: 768px) 20vw, 40vw"
              className={element.name === "Agni" ? "object-cover object-[62%_60%]" : "object-cover"}
            />
          </div>
          <div className="md:mt-5">
            <ElementSymbol name={element.name} className="size-9 text-brass-deep max-md:hidden" />
            <h3 className="type-item md:mt-3">
              {element.name}
              <span className="ml-2 text-base font-normal text-muted">{element.english}</span>
            </h3>
            <p className="type-small mt-1">{element.association}</p>
            <p className="type-caption mt-1 text-muted">{element.direction}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
