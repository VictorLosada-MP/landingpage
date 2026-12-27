const steps = [
  'Construyo el sistema que tu negocio necesita, partiendo de cómo ya vendes.',
  'Te dejo las herramientas para generar contenido y ventas sin depender de terceros.',
  'Te enseño a usarlo (dos sesiones + material).',
  'Te acompaño: una sesión de seguimiento a los 15 días para ajustar lo que ya estás usando.',
]

export function Enfoque() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="text-xs font-medium tracking-widest text-ink-muted uppercase">
          El enfoque
        </p>

        <h2 className="mt-6 max-w-3xl text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          No te entrego solo un sistema.
          <span className="mt-2 block text-ink-muted">Te dejo con la capacidad de usarlo.</span>
        </h2>

        <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
          <p>
            Para dueños de negocio que ya venden y quedan volando cuando algo falla. La mayoría de soluciones terminan cuando se entrega el proyecto. Aquí el trabajo no
            termina en la entrega.
          </p>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <li key={item} className="bg-ink p-7 sm:p-8">
              <span className="font-mono text-sm text-ink-muted tabular-nums">
                0{index + 1}
              </span>
              <p className="mt-2 text-base leading-relaxed text-ink-muted text-pretty">
                {item}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 max-w-2xl border-t border-ink-border pt-8 text-lg font-medium tracking-tight text-balance sm:text-xl">
          El objetivo no es entregarte algo y desaparecer. Es que salgas con el sistema, las herramientas y la capacidad de seguir sin mí.
        </div>
      </div>
    </section>
  )
}
