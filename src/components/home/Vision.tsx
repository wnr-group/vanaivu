const PILLARS = ["Human creativity", "Skilled tailoring", "Technology"];

export function Vision() {
  return (
    <section className="bg-mist" aria-labelledby="vision-h">
      <div className="container-x py-24 lg:py-32 text-center">
        <p className="eyebrow text-lavender">Our vision</p>
        <h2 id="vision-h" className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.15] mt-6">
          Wear what you <em className="italic text-lavender">truly imagine.</em>
        </h2>
        <p className="mx-auto mt-10 max-w-3xl font-logo text-[22px] lg:text-[28px] leading-[1.6]">
          Vanaivu envisions a future where everyone has the freedom to wear what they truly imagine—where personal style is not restricted by ready-made collections, standard sizes, or seasonal trends.
        </p>
        <span aria-hidden className="mx-auto mt-10 block h-12 w-px bg-gold" />
        <p className="mx-auto mt-10 max-w-xl text-[15px] leading-relaxed text-stone">
          We bring together human creativity, skilled tailoring and technology to make personalized fashion accessible, simple and meaningful.
        </p>
        <ul className="mx-auto mt-12 flex max-w-3xl flex-col border-y border-gold/40 sm:flex-row">
          {PILLARS.map((p) => (
            <li key={p} className="eyebrow flex-1 border-gold/40 py-5 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l">{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
