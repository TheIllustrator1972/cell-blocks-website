import { howToPlay } from "./constants";

const HowToPlay = () => {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 pb-8 sm:px-6">
      <h2 className="mb-4 text-center text-2xl font-black text-dark-app-name-text dark:text-light-app-name-text sm:text-3xl">
        How to Play
      </h2>
      <ol className="chunky-card space-y-4 p-5 sm:p-6">
        {howToPlay.map((rule, index) => (
          <li key={rule} className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-block-yellow text-sm font-black text-black">
              {index + 1}
            </span>
            <p className="pt-1 text-base font-semibold leading-snug text-black dark:text-white sm:text-lg">
              {rule}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowToPlay;
