const CellBlocksLogo = () => {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/AppLogo/AppLogo.svg"
        alt=""
        className="h-10 w-10 rounded-[10px] sm:h-12 sm:w-12"
      />
      <span className="text-xl font-black tracking-tight text-dark-app-name-text dark:text-light-app-name-text sm:text-2xl md:text-3xl">
        Cell Blocks
      </span>
    </div>
  );
};

export default CellBlocksLogo;
