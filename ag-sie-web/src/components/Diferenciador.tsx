import FadeIn from "./FadeIn";
import { CMP } from "@/lib/data";

export default function Diferenciador() {
  return (
    <section id="diferenciador" className="band border-t rule">
      <div className="wrap">
        <FadeIn><h2 className="max-w-[20ch]">La utilidad de una engorda se gana o se pierde entre la comida y el peso.</h2></FadeIn>
        <FadeIn><p className="lede mt-6">Cuando cada área anota por su lado, nadie ve cuánto costó de verdad cada kilo. AG-SIE amarra todo al lote, desde que el ganado sale de origen hasta que se vende.</p></FadeIn>
        <FadeIn className="mt-16">
          <div className="grid grid-cols-2 gap-6 border-b rule pb-3 text-[15px]">
            <span className="mute">Hoy en muchos corrales</span>
            <span className="font-semibold text-ac">Con AG-SIE</span>
          </div>
          {CMP.map(([a, b]) => (
            <div key={a} className="grid grid-cols-2 gap-6 border-b rule py-5">
              <span className="mute">{a}</span>
              <span>{b}</span>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
