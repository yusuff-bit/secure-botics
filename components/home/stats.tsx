import { Counter } from '@/components/counter'
import { Reveal } from '@/components/reveal'
import { stats } from '@/lib/content'

export function Stats() {
  return (
    <section className="border-y border-border bg-card/40 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 80}
            className="text-center lg:text-left"
          >
            <div className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals ?? 0}
              />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
