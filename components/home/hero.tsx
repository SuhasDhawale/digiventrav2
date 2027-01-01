import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/services'
import { whatsappLink } from '@/lib/site'
import { TrackedLink } from '@/components/site/tracked-link'
import { WhatsAppIcon } from '@/components/site/brand-icons'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40 lg:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_0%,rgb(7_91_255/0.22),transparent_70%)]"
      />
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_65%)]"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            Digital marketing &amp; web development agency
          </p>

          <h1
            className="fade-up mt-6 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            We build <span className="text-electric">digital growth</span> for ambitious businesses.
          </h1>

          <p
            className="fade-up mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            Strategic marketing, creative content, websites and performance-driven campaigns, planned
            and run by a founder-led team.
          </p>

          <div
            className="fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <TrackedLink
              href="/contact"
              event="cta_click"
              eventLabel="hero_start"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-shadow hover:shadow-[0_0_36px_-6px_#075bff]"
            >
              Start your project <ArrowUpRight className="size-4" aria-hidden />
            </TrackedLink>
            <TrackedLink
              href={whatsappLink()}
              event="whatsapp_click"
              eventLabel="hero"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp us
            </TrackedLink>
          </div>
        </div>

        <div className="fade-up lg:col-span-5" style={{ animationDelay: '320ms' }}>
          <div className="glass rounded-2xl border border-border p-2">
            <p className="px-4 pb-2 pt-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              What we do
            </p>
            <ul>
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-primary/15 sm:text-base"
                  >
                    {s.name}
                    <ArrowRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-1 flex items-center justify-between rounded-xl border-t border-border px-4 py-3.5 text-sm font-semibold text-accent"
            >
              View all services <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
