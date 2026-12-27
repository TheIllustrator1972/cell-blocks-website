export const appData = {
  name: "Cell Blocks",
  title: "Fill the grid with rectangles.",
  description:
    "A Shikaku puzzle game for iPhone and iPad. Every number is a rectangle’s area. Drag to cover each clue, fill every cell, and solve a unique board.",
  isLaunched: false,
  socialLinks: {
    email: "mailto:theillustrator2001@gmail.com",
    twitter: "https://x.com/devillus1972",
    linkedin: "https://www.linkedin.com/in/nileshsk1/",
    website: "https://nileshkamble.co.in/",
  },
  appStoreLink:
    "https://apps.apple.com/in/developer/nilesh-kamble/id1790227862",
};

export const howToPlay = [
  "Drag to draw a rectangle on the grid.",
  "Each rectangle must contain exactly one number.",
  "The number is the rectangle’s area, so a 6 covers six cells.",
  "Rectangles cannot overlap. Fill every cell to win.",
  "Gray blocks are given clues. They are already solved.",
  "A wrong rectangle costs a heart. Easy allows 2 mistakes, Medium 3, and Hard or Custom 5.",
];

export const features = [
  {
    title: "Unique puzzles",
    description: "Every board is generated on device and has one solution.",
    fill: "bg-block-yellow",
  },
  {
    title: "Easy to Hard",
    description: "Play 6×6, 8×8, or 10×10, or pick a custom grid from 4×4 to 12×12.",
    fill: "bg-block-orange",
  },
  {
    title: "Color by area",
    description: "Solved rectangles share a color when they cover the same number of cells.",
    fill: "bg-block-green",
  },
  {
    title: "Switchable themes",
    description: "Classic, Greyscale, and five bright palettes, including Candy Pop and Neo-Tokyo.",
    fill: "bg-block-blue",
  },
];

export const openGraphMetadata = {
  title: appData.name,
  description: appData.description,
  // The URL should be the place where the website is deployed
  url: "https://indie-app-landing-page-template.vercel.app/",
  siteName: appData.name,
  images: [
    {
      url: "/AppLogo/AppLogo.svg",
      width: 1200,
      height: 630,
      alt: appData.name,
    },
  ],
  locale: "en_US",
  type: "website",
};

export const twitterMetadata = {
  card: "summary_large_image",
  title: appData.name,
  description: appData.description,
  images: ["/AppLogo/AppLogo.svg"],
  creator: "@devillus1972",
};
