import { appData } from "./constants";
import CellBlocksLogo from "./CellBlocksLogo";
import SocialIcons from "./Contact/SocialIcons";
import ThemeButton from "./ThemeButton";

const Header = () => {
  return (
    <div className="mt-4 flex w-[90%] flex-col justify-between gap-4 sm:mt-6 md:mt-10 md:w-[80%] md:flex-row md:items-center md:gap-4 lg:w-[70%]">
      <a href="/" className="flex items-center gap-3 sm:gap-4" aria-label={appData.name}>
        <CellBlocksLogo />
      </a>
      <div className="flex items-center gap-4">
        <SocialIcons />
        <ThemeButton />
      </div>
    </div>
  );
};

export default Header;
