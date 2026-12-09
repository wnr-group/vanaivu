/** Holding page for a section whose content is still being prepared. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="container-x py-28 lg:py-40 text-center">
      <p className="eyebrow text-lavender">Coming soon</p>
      <h1 className="font-serif text-4xl lg:text-6xl mt-5">{title}</h1>
    </div>
  );
}
