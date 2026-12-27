import Link from "next/link";

const Copyright = () => {
  return (
    <div className="flex flex-col items-center gap-2 pb-6 text-center text-sm font-semibold text-light-copytight-text dark:text-dark-copytight-text sm:pb-4">
      <Link href="/privacy" className="underline-offset-4 hover:underline">
        Privacy Policy
      </Link>
      <p>© Nilesh Kamble 2026</p>
    </div>
  );
};

export default Copyright;
