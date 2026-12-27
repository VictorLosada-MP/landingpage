export function Problema() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              El problema
            </p>
            <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Ya vendes.
            </h2>
          </div>

          <div className="max-w-lg">
            <p className="text-base leading-relaxed text-muted-foreground">
              Pero cada vez que necesitas contenido, una respuesta o un ajuste, vuelves a improvisar o a pedir ayuda.
            </p>

            <p className="mt-8 text-base leading-relaxed text-muted-foreground text-pretty">
              No hay un sistema que sostenga las ventas y el contenido cuando tú no estás encima.
            </p>

            <p className="mt-8 text-base leading-relaxed text-muted-foreground text-pretty">
              Por eso se pierde ritmo. Y por eso el negocio se siente más frágil de lo que debería.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
