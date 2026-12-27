import { features } from "./constants";

const Features = () => {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-8 sm:px-6">
      <h2 className="mb-4 text-center text-2xl font-black text-dark-app-name-text dark:text-light-app-name-text sm:text-3xl">
        Inside the game
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <article key={feature.title} className="chunky-card p-5">
            <div
              className={`mb-3 inline-block rounded-lg border-2 border-black px-3 py-1 text-sm font-black uppercase tracking-wide text-black ${feature.fill}`}
            >
              {feature.title}
            </div>
            <p className="text-base font-semibold leading-relaxed text-black dark:text-white">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Features;
