import FadeIn from "./FadeIn";
import { FAQ } from "@/lib/data";
import { CONFIG, waLink } from "@/lib/config";

export default function Faq() {
  return (
    <section id="faq" className="band border-t rule">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
        <FadeIn>
          <h2>Preguntas de corral.</h2>
          <a className="btn btn-ln mt-8" href={waLink(CONFIG.MSG_FAQ)} target="_blank" rel="noopener">Tengo otra pregunta</a>
        </FadeIn>
        <FadeIn className="border-t rule">
          {FAQ.map(([q, a]) => (
            <details key={q} className="border-b rule">
              <summary className="flex items-center justify-between gap-4 py-5 text-[19px] font-semibold">
                {q}
                <span className="plus text-3xl leading-none text-ac" aria-hidden="true">+</span>
              </summary>
              <p className="mute max-w-[60ch] pb-6">{a}</p>
            </details>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
