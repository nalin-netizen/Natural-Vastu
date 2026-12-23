import { DirectionalCompass } from "@/components/loading/DirectionalCompass";
import { WEBSITE_SETTINGS } from "@/data/static-site";

/** Only connections that took this long to reach the first paint see the loader. */
const SLOW_AFTER_MS = 1800;
/** The loader always leaves by this point, whatever is still downloading. */
const LEAVE_BY_MS = 1000;

/*
 * Runs before the first paint, so the loader never covers a page that is already visible.
 * It leaves when the text is ready in its own font, at the limit above, or on any input. It does
 * not wait for photographs, which have their own placeholders; document.fonts.ready would, in Chrome.
 * Without JavaScript it is never shown.
 */
const script = `(function(){
if(performance.now()<${SLOW_AFTER_MS})return;
var h=document.documentElement,left=false,inputs=["keydown","pointerdown","wheel","touchstart"];
function leave(){if(left)return;left=true;
inputs.forEach(function(e){removeEventListener(e,leave,true)});
h.setAttribute("data-loading","leaving");
setTimeout(function(){h.removeAttribute("data-loading")},220)}
function wait(){document.fonts.load("1em "+getComputedStyle(h).getPropertyValue("--font-dm-sans")).then(leave,leave)}
h.setAttribute("data-loading","");
setTimeout(leave,${LEAVE_BY_MS});
inputs.forEach(function(e){addEventListener(e,leave,{capture:true,passive:true})});
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",wait):wait()
})()`;

/** Directional Harmony: the logo inside a compass, for genuinely slow first visits. */
export function BrandLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div className="brand-loader" aria-hidden="true">
        <div className="relative grid size-52 place-items-center md:size-60 lg:size-68">
          <DirectionalCompass className="brand-loader-compass absolute inset-0 size-full" />
          {/* The header uses the same file, so the loader adds no request. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={WEBSITE_SETTINGS.logo_transparent_url}
            alt=""
            width={400}
            height={276}
            fetchPriority="low"
            className="brand-loader-logo h-auto w-32 md:w-36 lg:w-42"
          />
        </div>
        <p className="brand-loader-compass type-small mt-6 text-muted">Harmony in every direction.</p>
      </div>
    </>
  );
}
