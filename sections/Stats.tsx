import { stats } from "@/data/data";
import Counter from "@/components/Counter";

export default function Stats() {
  return (
    <section className="bg-primary-dark py-16 text-white">
      <div className="container-x grid grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <Counter
              value={stat.value}
              suffix={stat.suffix}
              className="font-display text-4xl text-white md:text-5xl"
            />
            <p className="mt-2 text-xs uppercase tracking-wide text-primary-50/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
