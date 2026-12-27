import AppTitleAndDescription from "./common/AppTitleAndDescription";
import Header from "./common/Header";
import "@fortawesome/fontawesome-svg-core/styles.css";
import AppScreenshots from "./common/AppScreenshots";
import Copyright from "./common/Copytight/Copyright";
import HowToPlay from "./common/HowToPlay";
import Features from "./common/Features";

export default function Home() {
  return (
    <div className="flex min-h-screen w-screen flex-col items-center bg-light-background dark:bg-dark-background">
      <Header />
      <main className="mt-8 w-full flex-grow">
        <AppTitleAndDescription />
        <AppScreenshots />
        <HowToPlay />
        <Features />
      </main>
      <footer>
        <Copyright />
      </footer>
    </div>
  );
}
