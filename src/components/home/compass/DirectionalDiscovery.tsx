"use client";

import { DirectionInformation } from "@/components/home/compass/DirectionInformation";
import { VastuCompass } from "@/components/home/compass/VastuCompass";
import { useDirection } from "@/components/learning/useDirection";
import { Container } from "@/components/ui/Layout";
import { DIRECTION_ZONES } from "@/lib/direction-zones";

/**
 * Home hero. `children` (headline and actions) and `photo` are rendered on the server; this
 * component only holds the selected direction shared by the compass and its information.
 */
export function DirectionalDiscovery({
  children,
  photo,
}: {
  children: React.ReactNode;
  photo: React.ReactNode;
}) {
  const { index, setIndex, buttons, onKeyDown } = useDirection();
  const count = DIRECTION_ZONES.length;

  return (
    <Container className="grid items-center gap-x-10 gap-y-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-y-7 lg:py-12 xl:py-14">
      <div className="lg:col-span-6 lg:self-end">{children}</div>
      <VastuCompass
        index={index}
        onSelect={setIndex}
        onKeyDown={onKeyDown}
        buttons={buttons}
        className="mx-auto w-full max-w-[620px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1"
      >
        {photo}
      </VastuCompass>
      <DirectionInformation
        index={index}
        onStep={(step) => setIndex((index + step + count) % count)}
        className="mx-auto w-full max-w-[620px] max-lg:-mt-4 lg:col-span-6 lg:mx-0 lg:max-w-[30rem] lg:self-start"
      />
    </Container>
  );
}
