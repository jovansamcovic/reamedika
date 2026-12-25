import { TESTIMONIALS } from "@/src/5-entities/testimonial";

export function Testimonials() {
  return (
    <ul className="border-t border-line">
      {TESTIMONIALS.map((item) => (
        <li key={item.name} className="grid gap-x-10 gap-y-3 border-b border-line px-4 py-7 sm:grid-cols-2 md:px-6">
          <div>
            <h2 className="ui-title text-[clamp(26px,3.5vw,50px)]">{item.name}</h2>
            <p className="mt-1.5 text-ash">{item.role}</p>
          </div>
          <p className="max-w-[34em] text-[18px] leading-normal sm:text-[20px]">{item.summary}</p>
        </li>
      ))}
    </ul>
  );
}
