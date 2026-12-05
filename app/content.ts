// Words shown on the pages and reused in structured data, so the two never drift.

export const BRAND = "Tiny Acorn Games";
export const BRAND_TITLE = "Tiny Acorn Games: calm, kind games for little ones";
export const BRAND_DESCRIPTION =
  "Tiny Acorn Games makes calm, kind games for children about 3 to 6. No ads, pay once, works offline, collects no data. Made by a family, for families.";
export const GAME_PATH = "/hide-and-seek-sanctuary/";

export const NAME = "Hide & Seek Sanctuary";
export const TITLE = "Hide & Seek Sanctuary: a calm animal game for kids 3 to 6";
export const DESCRIPTION =
  "A calm, ad-free animal game for children about 3 to 6. Find lost baby animals, bring them home to their families and build your own wildlife sanctuary. Pay once, works offline, collects no data.";
export const PRICE = "4.99";

export const FAQ: { q: string; a: string; link?: { text: string; href: "privacy" } }[] = [
  {
    q: "Are there ads or in-app purchases?",
    a: "No ads, ever, and no subscriptions. You pay once for the whole game shown here. Your child will never see a button that costs money: if we add extra worlds later, they will sit in the grown-ups area behind a parent check, and you can simply ignore them.",
  },
  {
    q: "Does it need the internet?",
    a: "No. It works fully offline, so it's good for car trips and flights. The app has no internet access at all.",
  },
  {
    q: "What data does it collect?",
    a: "None. Each child's progress is saved only on your device.",
    link: { text: "Read the privacy policy", href: "privacy" },
  },
  {
    q: "What ages is it for?",
    a: "Children about 3 to 6. Younger children enjoy it with a grown-up next to them. Leo reads everything aloud, so no reading is needed.",
  },
  {
    q: "Can more than one child play?",
    a: "Yes. Each child gets their own profile, with their own animals, keeper and skill levels.",
  },
  {
    q: "Will animals get sad if my child doesn't play?",
    a: "Never. There are no streaks, timers or reminders, and the animals are always happy to see them.",
  },
];

export const VIDEOS = {
  explore: {
    name: "Explore three wild worlds",
    description: "Real gameplay: searching the savannah, rainforest and polar lands for hidden baby animals and bringing them home.",
    duration: "PT1M41S",
  },
  sanctuary: {
    name: "Create your sanctuary",
    description: "Real gameplay: feeding, playing with and brushing the animals in the sanctuary, then decorating the keeper's hut.",
    duration: "PT1M10S",
  },
  adaptive: {
    name: "Grows with your child",
    description: "Real gameplay: counting at an easy level, the grown-ups area showing each skill's level, then a harder round.",
    duration: "PT1M7S",
  },
} as const;

export const VIDEO_DATE = "2026-12-01";
