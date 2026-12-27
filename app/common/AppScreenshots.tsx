const allScreenshots = [
  {
    src: "/AppScreenshots/01-midgame.png",
    alt: "Fill the board",
  },
  {
    src: "/AppScreenshots/02-drag.png",
    alt: "Drag a rectangle",
  },
  {
    src: "/AppScreenshots/03-hard.png",
    alt: "Bigger boards, same rule",
  },
  {
    src: "/AppScreenshots/04-theme.png",
    alt: "Pick a brighter theme",
  },
  {
    src: "/AppScreenshots/05-howtoplay.png",
    alt: "Learn it in one screen",
  },
];

const visibilityClass = (index: number) => {
  if (index === 0) return "block";
  if (index < 3) return "hidden md:block";
  return "hidden lg:block";
};

const AppScreenshots = () => {
  return (
    <div className="w-full px-4 pb-8 pt-2 sm:px-6 md:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 md:gap-3 lg:grid-cols-5 lg:gap-4">
        {allScreenshots.map((screenshot, index) => (
          <div
            key={screenshot.src}
            className={`relative overflow-visible ${visibilityClass(index)}`}
          >
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              className="mx-auto max-h-[52vh] w-full object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppScreenshots;
