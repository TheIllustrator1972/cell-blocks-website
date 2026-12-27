import { appData } from "./constants";
import DownloadOnTheAppStore from "./Download/DownloadOnTheAppStore";

const AppTitleAndDescription = () => {
  return (
    <div className="flex flex-col items-center p-4 text-center sm:p-6 md:p-8 lg:p-10">
      <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.18em] text-dark-app-name-text dark:text-light-app-name-text sm:text-base">
        {appData.name}
      </p>
      <h1 className="mb-3 max-w-3xl text-4xl font-black tracking-tight text-dark-app-name-text dark:text-light-app-name-text sm:text-5xl md:text-6xl">
        {appData.title}
      </h1>
      <p className="max-w-2xl text-lg font-semibold leading-relaxed text-dark-app-name-text dark:text-light-app-name-text sm:text-xl">
        {appData.description}
      </p>
      {appData?.isLaunched ? (
        <DownloadOnTheAppStore />
      ) : (
        <p className="mt-5 inline-block rounded-xl border-[3px] border-black bg-block-yellow px-4 py-2 text-base font-black uppercase tracking-wide text-black shadow-[2px_3px_0_#000] dark:border-white dark:shadow-[2px_3px_0_#fff] sm:text-lg">
          Coming soon on the App Store
        </p>
      )}
    </div>
  );
};

export default AppTitleAndDescription;
