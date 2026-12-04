// Catalog of everything LNF COMMERCE INC publishes. Add one entry per app or game.
// Apps get a page at /apps/<slug>, games at /games/<slug> — use that URL as the
// website / marketing URL in App Store Connect, Play Console and TikTok, unless the
// product has its own website.
export type Product = {
  slug: string; // URL segment, lowercase-with-dashes; keep it stable once live
  name: string; // store listing title, or its brand part (e.g. "BreezeBiz" for "BreezeBiz: Bills & Bookings")
  kind: "app" | "game";
  tagline: string;
  icon?: string; // square icon under /public, shown on the product cards
  added: string; // YYYY-MM-DD the product was first listed on this site
  description: string;
  status: "live" | "coming-soon";
  links: {
    appStore?: string; // https://apps.apple.com/app/id<number>
    googlePlay?: string; // https://play.google.com/store/apps/details?id=<package>
    tiktok?: string;
  };
  packageName?: string; // Android application ID / iOS bundle ID, e.g. com.lnfcommerce.example
  // Data this product collects beyond the company Privacy Policy (shown on its page).
  extraData?: string[];
  // Set these only when the product has its own website, policies or support address.
  // Its page, and the company Privacy, Terms and Delete-account pages, then point there.
  website?: string;
  privacyUrl?: string;
  termsUrl?: string;
  deleteAccountUrl?: string;
  supportEmail?: string;
  // Set this to give the product an App Store–style page (icon header, store buttons,
  // facts strip, screenshots, sectioned description, information table) instead of the
  // plain text page. Keep the facts in step with the live store listings.
  listing?: Listing;
};

export type Listing = {
  subtitle: string; // one line under the name
  price: string; // e.g. "Free · In-App Purchases"
  facts: { label: string; value: string; note?: string }[]; // the strip under the header
  screenshots: { src: string; alt: string }[]; // portrait phone shots under /public, all the same size
  screenshotSize: { width: number; height: number };
  intro: string[]; // opening paragraphs of the description
  sections: { title: string; points: string[] }[];
  information: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "my-screen-size-calculator",
    icon: "/products/my-screen-size-calculator.png",
    added: "2026-12-04",
    name: "My Screen Size Calculator",
    kind: "app",
    tagline: "What size TV or monitor to buy for where you sit, and which model.",
    description:
      "My Screen Size Calculator is a free website that works out how big a TV or monitor should be for where you sit, then shows which models are worth buying at that size. Set your viewing distance and it gives the size from the viewing angles cinemas are built to. TVs are shown in three tiers (OLED and RGB Mini-LED, Mini-LED, regular 4K), each with its price today at Amazon, Best Buy, the maker's own store, Walmart and P.C. Richard, checked three times a day. Before you buy, it tells you whether the TV's feet fit your stand and what a wall mount needs. Monitors are ranked for your desk distance and what you do, with a check that a monitor arm can hold them. In English and Chinese. No account needed.",
    status: "live",
    links: {},
    website: "https://www.myscreensizecalculator.com",
    privacyUrl: "https://www.myscreensizecalculator.com/privacy",
  },
  {
    slug: "little-field-guide",
    icon: "/products/little-field-guide.png",
    added: "2026-11-27",
    name: "3D Encyclopedia of Everything",
    kind: "app",
    tagline: "From ants to aircraft carriers: 320+ animals and 49 vehicles in real-size 3D.",
    description:
      "3D Encyclopedia of Everything (Little Field Guide) puts the world side by side at real size. Meet 320+ animals and 49 vehicles in detailed 3D: dinosaurs, dogs, ocean life, bugs and spiders, ships, planes, trains and diggers. Learn real facts about each one in nine languages, compare any two, and send a one-tap 3D parade to your TV. Free with ads, no account needed.",
    status: "live",
    links: {
      appStore: "https://apps.apple.com/app/id6835717538",
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.littlefieldguide",
    },
    packageName: "com.lnfcommerce.littlefieldguide",
    extraData: [
      "Favorites count: when you tap the heart on an animal, the app sends a random install number and the animal's ID to our server so we can show how many people have favorited it. The number is not linked to your name, account, device ID or advertising ID.",
      "Ads: the free version shows ads through Google AdMob. A one-time purchase removes them.",
    ],
    listing: {
      subtitle: "Real-size comparison and a parade for your TV",
      price: "Free · Offers In-App Purchases",
      facts: [
        { label: "Age", value: "4+", note: "Years old" },
        { label: "Category", value: "Education", note: "Reference" },
        { label: "In 3D", value: "370+", note: "Animals and vehicles" },
        { label: "Languages", value: "9", note: "EN, ZH, ES and 6 more" },
        { label: "Account", value: "None", note: "No sign-in" },
      ],
      screenshotSize: { width: 660, height: 1434 },
      screenshots: [
        { src: "/products/little-field-guide/01-meet.webp", alt: "A T. rex in 3D next to an adult for scale" },
        { src: "/products/little-field-guide/02-vehicles.webp", alt: "New: vehicles at real size, from rockets to diggers" },
        { src: "/products/little-field-guide/03-home.webp", alt: "The home screen with all five sections" },
        { src: "/products/little-field-guide/04-bugs.webp", alt: "New: an insect shown life-size next to a hand" },
        { src: "/products/little-field-guide/05-parade.webp", alt: "The parade show" },
        { src: "/products/little-field-guide/06-compare.webp", alt: "Two entries compared side by side" },
        { src: "/products/little-field-guide/07-share.webp", alt: "New: a museum-style poster with a collection number and QR code" },
        { src: "/products/little-field-guide/08-quiz.webp", alt: "The find-it quiz with three cards" },
        { src: "/products/little-field-guide/09-dog.webp", alt: "A dog breed in 3D" },
        { src: "/products/little-field-guide/10-learn.webp", alt: "Facts and questions about an animal" },
      ],
      intro: [
        "How big is a T. rex next to a rocket? A honeybee next to your finger? An aircraft carrier next to the Statue of Liberty?",
        "3D Encyclopedia of Everything (Little Field Guide) puts the world side by side at real size. Meet 320+ animals and 49 vehicles in detailed 3D: dinosaurs, dogs, ocean life, bugs and spiders, ships, planes, trains and diggers. Learn real facts about each one, compare any two, then tap once to send a 3D parade to your TV.",
      ],
      sections: [
        {
          title: "Everything at real size, side by side",
          points: [
            "Every entry stands beside something you know: an adult, a hand, a diver, a giraffe, or the Statue of Liberty.",
            "Compare any two face to face (T. rex vs. Triceratops, Chihuahua vs. Great Dane, shark vs. blue whale, a beetle vs. your hand) and see who is bigger, and by how much.",
            "Spin 360° in detailed 3D scenes. Tap an animal to hear it roar or bark.",
          ],
        },
        {
          title: "New: vehicles",
          points: [
            "49 machines at real size: planes and spacecraft, trains, ships and submarines, construction machines, and military vehicles.",
            "Wheels turn, tracks roll and rotors spin.",
          ],
        },
        {
          title: "New: bugs and spiders",
          points: [
            "53 insects and spiders shown life-size next to a hand: beetles, butterflies, bees, ants, mantises and more.",
            "Butterflies and dragonflies fly in and land on a branch.",
          ],
        },
        {
          title: "Five sections, one encyclopedia",
          points: [
            "Dinosaurs and prehistoric life: 80 dinosaurs plus pterosaurs, ancient sea reptiles and Ice Age giants.",
            "Dogs: 57 breeds with origin, group and real-life proportions.",
            "Ocean: 80+ sea animals, from clownfish to blue whale.",
            "Bugs and spiders: 53 species.",
            "Vehicles: 49 ships, planes, trains and trucks.",
            "Every entry has a collection number, and you can search all sections from the home screen. New entries arrive over the air, with no app update needed.",
          ],
        },
        {
          title: "One-tap parade on your TV",
          points: [
            "Tap Show and sit back: they walk onto the stage one by one, strike a pose and announce their names.",
            "Cast it to your living-room TV with AirPlay or Chromecast and use your phone as the remote.",
          ],
        },
        {
          title: "Play, share and learn",
          points: [
            "Find it: hear a name and pick the right card.",
            "Share a museum-style poster of any entry, with a QR code so friends can find the app.",
            "Museum-style facts (length, height, weight, diet, era, habitat) and answers to the questions people actually ask.",
            "Read and listen side by side in 9 languages: English, Chinese, Spanish, Korean, French, Russian, Vietnamese, Filipino and Arabic.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "Free with ads; a single one-time purchase removes ads forever. Nothing else is locked.",
            "No account, no sign-in. Viewed models stay on your device for offline viewing.",
            "Optional weekend reminder, off by default.",
            "Measurements follow mainstream published estimates; 3D models, reference art and narration were made with AI tools and curated by our team.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Education, Reference" },
        { label: "Compatibility", value: "iPhone and iPad with iOS 15 or later · Android 7.0 or later" },
        { label: "Languages", value: "English, Chinese, Spanish, French, Korean, Russian, Vietnamese, Filipino, Arabic" },
        { label: "Age rating", value: "4+" },
        { label: "Price", value: "Free" },
        { label: "In-app purchase", value: "Remove Ads, one-time" },
      ],
    },
  },
  {
    slug: "breezebiz",
    icon: "/products/breezebiz.png",
    added: "2026-10-13",
    name: "BreezeBiz",
    kind: "app",
    tagline: "Run your shop from your phone.",
    description:
      "BreezeBiz is the app for one-person shops: nail techs, home chefs, resellers, repair pros and other small businesses. Each shop gets its own page at one link, where customers book appointments, order products or the weekly menu, and message the owner. From their phone, owners write up bills and text them to customers, mark them paid by Zelle, Venmo or cash, keep one calendar, and see simple reports for tax time. A built-in shop assistant drafts bookings and bills from a typed or spoken request. In English and Chinese. Free to start, no card needed.",
    status: "live", // web app is live; Play and App Store listings are not public yet
    links: {},
    packageName: "app.breezebiz.provider",
    website: "https://breezebiz.app",
    privacyUrl: "https://breezebiz.app/privacy",
    termsUrl: "https://breezebiz.app/terms",
    deleteAccountUrl: "https://breezebiz.app/delete-account",
    supportEmail: "support@breezebiz.app",
  },
  {
    slug: "qbouncy-kingdom",
    icon: "/products/qbouncy-kingdom.png",
    added: "2026-10-13",
    name: "QBouncy Kingdom",
    kind: "game",
    tagline: "Link jellies and wake up the kingdom.",
    description:
      "QBouncy Kingdom is a link-and-match puzzle game. Draw a line through three or more jellies of the same color, in any of eight directions, to pop them. Long chains turn into special jellies that clear rows, blast areas or change colors. Beat the bosses of the Gray Fog across 100 levels in five worlds. Free to play, no account needed, and it works offline.",
    status: "live",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.qkingdom",
    },
    packageName: "com.lnfcommerce.qkingdom",
  },
  {
    slug: "timber-siege",
    icon: "/products/timber-siege.png",
    added: "2026-10-28",
    name: "Timber Siege: Hold Till Dawn",
    kind: "game",
    tagline: "Chop by day, defend your lodge by night.",
    description:
      "Timber Siege is a cozy action-defense game. Gather wood by day, repair your fence and build towers, then hold off waves of boars, wolves, bears, rhinos and rock monkeys until the sun comes up. Pick a hero, upgrade your lodge across ten levels, and play alone or with friends in online co-op. Free to play, no account needed.",
    status: "live",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.timbersiege",
    },
    packageName: "com.lnfcommerce.timbersiege",
    extraData: [
      "Anonymous play statistics (game opened, time played, ads watched) sent to our own server. They are not linked to your name or account.",
      "Online co-op: while you play with friends, a room code, your hero choice and the live game state are relayed through our game server.",
      "Optional save code: if you create one, your game progress is stored on our server under that code so you can restore it on another device.",
    ],
  },
  {
    slug: "tables-set",
    icon: "/products/tables-set.png",
    added: "2026-11-20",
    name: "Table's Set",
    kind: "game",
    tagline: "Play Mahjong and Hold'em together—no tiles or chips needed.",
    description:
      "Table's Set turns your phones into a full set of tiles, cards and play-for-fun chips when friends gather around a table. Host a 4-player Mahjong match or a 2-to-9-player Texas Hold'em table, let everyone scan a QR code or enter a 4-digit room code to take their seat in the browser, and optionally place a tablet or TV in the middle as a shared table screen. Includes solo practice with computer players, a built-in hand and tenpai guide, spoken tile calls, optional peer-to-peer voice chat, and an offline scorekeeper for physical Mahjong sets. In English and Chinese. Free to play, with virtual chips that have no cash value.",
    status: "live",
    links: {},
    packageName: "com.lnfcommerce.tablesset",
    website: "https://tablesset.lnfcommerce.com",
    extraData: [
      "Live table play: while you are in a room, your table display name, seat, room code and live hand state are relayed through our game server so everyone at the table stays in sync.",
      "Optional account: you can play as a guest, or sign in with email, Google or Apple to keep your display name and saved player nicknames across devices. You can delete your account at any time inside the app (Account → Delete Account).",
      "Optional voice chat: if you join table voice chat, audio streams peer-to-peer between players in the room over WebRTC and is not recorded or stored by us.",
    ],
  },
];

export function productPath(p: Pick<Product, "kind" | "slug">) {
  return `/${p.kind === "game" ? "games" : "apps"}/${p.slug}`;
}

/** "Oct 13, 2026" for a YYYY-MM-DD date (fixed to UTC so it never shifts a day). */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Days a product keeps its "New" badge after its `added` date. */
const NEW_DAYS = 30;

/** True while the product was added within the last NEW_DAYS days. Pages that show it revalidate daily so the badge drops off on its own. */
export function isNew(p: Pick<Product, "added">, now = Date.now()): boolean {
  return now - Date.parse(`${p.added}T00:00:00Z`) < NEW_DAYS * 86_400_000;
}
