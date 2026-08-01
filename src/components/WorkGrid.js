import { workGrid, picsum } from "../data/content";

export default function WorkGrid() {
  return (
    <section className="grid h-screen grid-cols-4 grid-rows-3 gap-[2px] bg-navy-deep">
      {workGrid.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="group relative block overflow-hidden"
        >
          <img
            src={picsum(item.seed, 600, 600)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.1s] ease-reveal group-hover:scale-[1.07]"
          />
        </a>
      ))}
    </section>
  );
}
