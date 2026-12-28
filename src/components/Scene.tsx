const scenes = {
  hero: ["sky", "far", "city", "near"],
  shanghai: ["sky", "far", "near"],
  hangzhou: ["sky", "far", "city", "near"],
  chengdu: ["sky", "city", "near"],
} as const;

/** A drawn landscape in layers that move at different speeds. The drawings come from art/. */
export function Scene({ name }: { name: keyof typeof scenes }) {
  const first = name === "hero";
  return (
    <div className={`scene scene--${name}`} aria-hidden="true">
      {scenes[name].map((layer) => (
        <picture key={layer}>
          {!first && <source media="(max-width: 48rem)" srcSet={`/scenes/${name}-${layer}-m.webp`} />}
          <img
            className={`scene__layer scene__layer--${layer}`}
            src={`/scenes/${name}-${layer}.webp`}
            alt=""
            width={2400}
            height={1500}
            decoding="async"
            loading={first ? "eager" : "lazy"}
            fetchPriority={first ? "high" : undefined}
          />
        </picture>
      ))}
    </div>
  );
}
