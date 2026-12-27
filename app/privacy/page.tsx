import Link from "next/link";
import { appData } from "../common/constants";
import Header from "../common/Header";
import Copyright from "../common/Copytight/Copyright";
import "@fortawesome/fontawesome-svg-core/styles.css";

export default function Privacy() {
  return (
    <div className="flex min-h-screen w-screen flex-col items-center bg-light-background dark:bg-dark-background">
      <Header />
      <main className="mt-8 w-full max-w-3xl flex-grow px-4 pb-10 sm:px-6">
        <article className="chunky-card p-6 text-black dark:text-white sm:p-8">
          <h1 className="mb-4 text-3xl font-black">Privacy Policy</h1>
          <p className="mb-6 text-sm font-semibold opacity-70">
            Last updated: December 27, 2026
          </p>

          <div className="space-y-5 text-base font-semibold leading-relaxed">
            <p>
              This policy explains how {appData.name} handles information. The
              game is an iOS rectangle puzzle app. It does not require an
              account.
            </p>

            <section>
              <h2 className="mb-2 text-xl font-black">Information stored on your device</h2>
              <p>
                {appData.name} keeps game progress, the selected theme, haptic
                settings, and custom grid size on your device using local
                storage. That information stays on the device and is used only
                to resume play and remember your preferences.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-black">Advertising</h2>
              <p>
                The app shows a banner ad during play and a full-screen ad when
                you choose to restore hearts. Ads are served by Google AdMob.
                Google may collect device identifiers, IP address, and ad
                interaction data as described in{" "}
                <a
                  href="https://policies.google.com/privacy"
                  className="underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google’s Privacy Policy
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-black">Sharing</h2>
              <p>
                If you share a solved puzzle or the app, iOS presents the system
                share sheet. {appData.name} does not receive the contents of
                that share.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-black">This website</h2>
              <p>
                This landing page uses Google Analytics to understand visits.
                Google may collect standard analytics data such as pages viewed
                and approximate location.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-black">Contact</h2>
              <p>
                Questions about this policy can be sent to{" "}
                <a
                  href={appData.socialLinks.email}
                  className="underline underline-offset-4"
                >
                  {appData.socialLinks.email.replace("mailto:", "")}
                </a>
                .
              </p>
            </section>
          </div>

          <p className="mt-8">
            <Link href="/" className="font-black underline underline-offset-4">
              Back to {appData.name}
            </Link>
          </p>
        </article>
      </main>
      <footer>
        <Copyright />
      </footer>
    </div>
  );
}
