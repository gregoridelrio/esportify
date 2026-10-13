export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#eaedff] px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 -z-10 size-80 rounded-full border-[48px] border-white/30 sm:size-[26rem]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 -z-10 size-64 rounded-full bg-[#c3f400]/30 blur-3xl"
      />

      <div className="max-w-3xl">
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-[#131b2e] sm:text-4xl lg:text-5xl">
          Encuentra canchas gratis en Barcelona
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-[#626879] sm:text-base sm:leading-7">
          Descubre espacios para jugar al ping-pong, entrenar calistenia
          o disfrutar de una partida de petanca. Encuentra tu próximo
          lugar favorito al aire libre.
        </p>
      </div>
    </section>
  )
}
