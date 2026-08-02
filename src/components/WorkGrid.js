import { workGrid, picsum } from "../data/content";
import Reveal from "./primitives/Reveal";

export default function WorkGrid() {
  return (
    <section className="grid h-[900px] grid-cols-4 grid-rows-3 gap-[2px] bg-navy-deep">
      {workGrid.map((item) => (
        <Reveal
          key={item.id}
          as="a"
          href={item.href}
          className="group relative block overflow-hidden bg-navy-tint"
        >
          <img
            src={picsum(item.seed, 900, 700)}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.1s] ease-reveal group-hover:scale-[1.07]"
          />
        </Reveal>
      ))}
    </section>
  );
}
