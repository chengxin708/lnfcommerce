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
  // Wide picture (e.g. the store feature graphic) shown when the page is shared; the icon otherwise.
  shareImage?: string;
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
  // Set while the page is ready but must not go live (e.g. the name isn't final). A draft is left
  // out of `products`, so it gets no page, no card and no policy link until this is removed.
  draft?: boolean;
};

export type Listing = {
  subtitle: string; // one line under the name
  price: string; // e.g. "Free · In-App Purchases"
  facts: { label: string; value: string; note?: string }[]; // the strip under the header
  screenshots: { src: string; alt: string }[]; // shots under /public, all the same size (portrait or landscape)
  screenshotSize: { width: number; height: number };
  intro: string[]; // opening paragraphs of the description
  sections: { title: string; points: string[] }[];
  information: { label: string; value: string }[];
  // Stores the product is headed for but has no public listing in yet: shown as a greyed-out
  // "Coming soon" slot. Remove the store from here when its link goes into `links`.
  comingSoon?: ("appStore" | "googlePlay")[];
  // One sentence after the privacy line about accounts, e.g. "You do not need an account to use it."
  account?: string;
  // schema.org applicationCategory; defaults to GameApplication for games, UtilitiesApplication for apps.
  schemaCategory?: string;
};

const allProducts: Product[] = [
  {
    slug: "ant-pile",
    icon: "/products/ant-pile.png",
    shareImage: "/products/ant-pile/share.jpg",
    added: "2026-12-22",
    name: "Ant Pile",
    kind: "game",
    tagline: "Clear the 3D bug jam: tap bugs out, match colors and load every ant.",
    description:
      "Ant Pile (Ant Pile: Color Bug Jam Puzzle) is a 3D color jam puzzle about a parking lot packed with chubby bugs and a long line of ants waiting for a ride. Tap a bug that has a clear way out and it scoots to a parking spot; ants of the same color climb aboard, and once it's full, off it goes. Clear the whole jam to win across 100 levels. No timer, one-finger controls, in English and Chinese. Free to play, contains ads.",
    status: "live", // Google Play is live; the App Store listing is not public yet
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.antpile",
    },
    packageName: "com.lnfcommerce.antpile",
    listing: {
      subtitle: "Color Bug Jam Puzzle",
      price: "Free · Contains ads",
      account: "You do not need an account to play.",
      schemaCategory: "GameApplication",
      comingSoon: ["appStore"],
      facts: [
        { label: "Category", value: "Puzzle", note: "Color jam" },
        { label: "Levels", value: "100", note: "Easy to crowded" },
        { label: "Timer", value: "None", note: "Your own pace" },
        { label: "Purchases", value: "None", note: "Free to play" },
        { label: "Account", value: "None", note: "No sign-in" },
      ],
      screenshotSize: { width: 438, height: 779 },
      screenshots: [
        { src: "/products/ant-pile/01.webp", alt: "Total bug jam: a parking lot packed with ladybugs and caterpillars" },
        { src: "/products/ant-pile/02.webp", alt: "Match the colors and ants hop aboard" },
        { src: "/products/ant-pile/03.webp", alt: "100 levels of tiny traffic" },
        { src: "/products/ant-pile/04.webp", alt: "One tap at a time: free the way out" },
        { src: "/products/ant-pile/05.webp", alt: "All clear: the level is solved" },
      ],
      intro: [
        "A parking lot packed with chubby bugs, and a long line of ants waiting for a ride!",
        "Tap a bug that has a clear way out and it scoots over to a parking spot. Ants of the same color climb aboard, and once it's full, off it goes. Clear the whole traffic jam to win. Fill every spot with the wrong colors, and you're stuck!",
      ],
      sections: [
        {
          title: "How to play",
          points: [
            "Tap a bug to pull it out of the parking jam.",
            "Match its color to the ants waiting in line.",
            "Keep a parking spot open for the bug you need next.",
            "Clear every bug to solve the puzzle.",
          ],
        },
        {
          title: "Why you'll like it",
          points: [
            "100 jam puzzle levels that start easy and get properly crowded.",
            "Mystery bugs that hide their color and chained bugs that move in pairs.",
            "Cute 3D ladybugs, caterpillars and jelly ants, with one-finger controls.",
            "No timer: a relaxed logic puzzle you solve at your own pace.",
            "Stuck? Get an extra parking spot, sweep the parked bugs away, or speed things up.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Games, Puzzle" },
        { label: "Compatibility", value: "Android · iPhone coming soon" },
        { label: "Languages", value: "English, Chinese" },
        { label: "Price", value: "Free, contains ads" },
        { label: "In-app purchases", value: "None" },
      ],
    },
  },
  {
    slug: "anthill-generals",
    icon: "/products/anthill-generals.png",
    shareImage: "/products/anthill-generals/share.jpg",
    added: "2026-12-22",
    name: "Anthill Generals: Ant War RTS", // Chinese name 蚁丘大作战; renamed from Anthill Wars before launch (another Play game uses that name)
    kind: "game",
    tagline: "Command an ant army: take nests, raise a swarm, win the war.",
    description:
      "Anthill Generals is a real-time strategy game about tiny ants waging big wars. You are a crowned ant general: take nests, raise an ant army, lay siege and capture the enemy anthill to win. Pick one of 7 ant tribes and play skirmishes against 3 AI colonies, a 10-colony brawl, a roguelite expedition, 8 challenge levels, 3v3 and 5v5 team battles, or a room with friends. In English, Chinese and Russian. Free to play, contains ads.",
    status: "live", // Google Play is live; the App Store listing is not public yet
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.anthillwars",
    },
    packageName: "com.lnfcommerce.anthillwars", // kept from the old name
    listing: {
      subtitle: "Command an ant army",
      price: "Free · Contains ads",
      account: "You do not need an account to play.",
      schemaCategory: "GameApplication",
      comingSoon: ["appStore"],
      facts: [
        { label: "Category", value: "Strategy", note: "Ant battles" },
        { label: "Tribes", value: "7", note: "Each with its strengths" },
        { label: "Purchases", value: "None", note: "Free to play" },
        { label: "Online", value: "5v5", note: "Or play with friends" },
        { label: "Account", value: "None", note: "No sign-in" },
      ],
      screenshotSize: { width: 1043, height: 587 },
      screenshots: [
        { src: "/products/anthill-generals/01.webp", alt: "Lead the swarm: you are the ant general" },
        { src: "/products/anthill-generals/02.webp", alt: "Take every nest and grow your colony" },
        { src: "/products/anthill-generals/03.webp", alt: "Evolve mid-battle: pick one of three upgrades" },
        { src: "/products/anthill-generals/04.webp", alt: "7 ant tribes: find your style" },
        { src: "/products/anthill-generals/05.webp", alt: "Big team battles, 3v3 and 5v5" },
      ],
      intro: [
        "A real-time strategy game about tiny ants waging big wars.",
        "You are a crowned ant general: take nests, raise an ant army, lay siege and capture the enemy anthill to win!",
      ],
      sections: [
        {
          title: "General clash",
          points: [
            "Steer your general into battle while your swarm charges ahead.",
            "Tap a skill (Dash, Acid, Rally or Swarm) and it locks onto the enemy general.",
            "Hunt monsters, collect sugar, buy gear and unlock new troops.",
          ],
        },
        {
          title: "Skirmish: classic ant war RTS",
          points: [
            "You against 3 AI ant colonies on one map.",
            "7 ant tribes, each with its own strengths.",
            "Merge nests into advanced buildings, dig tunnels and ambush from the grass.",
          ],
        },
        {
          title: "More ways to play",
          points: [
            "Swarm: a 10-colony brawl.",
            "Expedition: a roguelite run.",
            "Challenges: 8 short levels, up to 3 stars each.",
            "Quick Match: 3v3 and 5v5 team battles; AI players fill any empty seats.",
            "Friends: share a room number and play together.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "Easy one-thumb controls with real strategy underneath.",
            "Cute 3D ants, sandy battlefields and changing weather.",
            "Unlock flags, badges and new looks for your colony.",
            "Free to play, with ads. Optional rewarded videos unlock tribes or give revive coins.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Games, Strategy" },
        { label: "Compatibility", value: "Android · iPhone coming soon" },
        { label: "Languages", value: "English, Chinese, Russian" },
        { label: "Price", value: "Free, contains ads" },
        { label: "In-app purchases", value: "None" },
      ],
    },
  },
  {
    slug: "v5-ink",
    icon: "/products/v5-ink.png",
    added: "2026-12-22",
    name: "v5.ink",
    kind: "app",
    tagline: "Send a file in seconds: a short link and QR code, no account.",
    description:
      "v5.ink is a free website for handing a file to someone, or to your own other device. Choose a file and you get a short link and a QR code right away, before the upload has finished. Whoever opens the link can download the file, with no account or app. Files up to 1 GB, up to 20 in one link, and you can send text too. Links last 30 minutes without an account, 1 hour signed in and 1 day with Pro, and the files are deleted when the link ends. Scripts and AI agents can send files through its API and MCP server. In nine languages.",
    status: "live",
    links: {},
    website: "https://v5.ink",
    privacyUrl: "https://legal.v5.ink/privacy",
    termsUrl: "https://legal.v5.ink/terms",
    listing: {
      subtitle: "Send large files by short link",
      price: "Free · Pro $1.99 a month",
      account: "You do not need an account to send or receive files.",
      facts: [
        { label: "Platform", value: "Web", note: "Any browser" },
        { label: "File size", value: "1 GB", note: "Up to 20 files a link" },
        { label: "Free link", value: "30 min", note: "Longer when signed in" },
        { label: "Languages", value: "9", note: "English, Chinese and more" },
        { label: "Account", value: "None", note: "No sign-in needed" },
      ],
      screenshotSize: { width: 485, height: 992 },
      screenshots: [
        { src: "/products/v5-ink/01.webp", alt: "Choose files or write text, and the link appears right away" },
        { src: "/products/v5-ink/02.webp", alt: "Pricing: free without an account, Pro for links that last a day" },
        { src: "/products/v5-ink/03.webp", alt: "API and MCP: send files from scripts and AI agents" },
      ],
      intro: [
        "Need a photo from your phone on your laptop, or a PDF in a client's hands, right now?",
        "Drop the file on v5.ink and you get a short link and a QR code before the upload is done. Type the link on the other device or scan the code, and download it there.",
      ],
      sections: [
        {
          title: "Send in seconds",
          points: [
            "Choose files, drop them anywhere on the page, or paste with Ctrl+V. Your link appears right away.",
            "Short links like v5.ink/hi are easy to type on another device; the QR code opens it on a phone.",
            "Write text or Markdown and share it as a link too.",
          ],
        },
        {
          title: "Private by default",
          points: [
            "Files are deleted when the link expires.",
            "Signed in, you can add a password, update the files or delete the link early.",
            "Images and videos are checked against known child sexual abuse material, and anyone can report a link.",
          ],
        },
        {
          title: "For developers and AI agents",
          points: [
            "An API and an MCP server send files and text and return a link, a QR code and the expiry time.",
            "Links and limits are the same as on the website.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "Sending and receiving files is free. Pro is $1.99 a month or $19.99 a year, and credits keep a link up to 365 days.",
            "Without an account each file can be downloaded 3 times; signed in, there is no limit.",
            "Install it as an app from the browser, and share files to it from your phone's share menu.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Utilities, Productivity" },
        { label: "Compatibility", value: "Any modern web browser, on phone or computer" },
        { label: "Languages", value: "English, Chinese (Simplified and Traditional), Japanese, Korean, Spanish, Portuguese, French, German" },
        { label: "Price", value: "Free · Pro $1.99 a month or $19.99 a year" },
        { label: "Account", value: "Optional" },
      ],
    },
  },
  {
    slug: "ai-contest",
    icon: "/products/ai-contest.png",
    added: "2026-12-22",
    name: "AI Contest",
    kind: "app",
    tagline: "AI competitions and hackathons you can still enter, sorted by deadline.",
    description:
      "AI Contest is a free website that lists the AI competitions, hackathons and Kaggle challenges open for entry worldwide, sorted by deadline. Each listing shows what it pays, when it closes in your time zone and who can enter, checked against the contest's official site and looked at again every day. Contests come from Kaggle, Devpost, Tianchi, DrivenData, Zindi and other platforms, and from organizers' own sites. Every listing has a brief you can paste into your AI chat, and AI assistants can read the list through its MCP server. In English, with a Chinese edition.",
    status: "live",
    links: {},
    website: "https://aicontest.info",
    privacyUrl: "https://aicontest.info/privacy/",
    termsUrl: "https://aicontest.info/terms/",
    listing: {
      subtitle: "AI competitions, sorted by deadline",
      price: "Free · Website, no download",
      account: "You do not need an account to use it.",
      facts: [
        { label: "Platform", value: "Web", note: "Any browser" },
        { label: "Checked", value: "Daily", note: "Against official sites" },
        { label: "Sources", value: "19+", note: "Kaggle, Devpost and more" },
        { label: "Languages", value: "2", note: "English, Chinese" },
        { label: "Account", value: "None", note: "No sign-in" },
      ],
      screenshotSize: { width: 485, height: 992 },
      screenshots: [
        { src: "/products/ai-contest/01.webp", alt: "Open AI contests sorted by deadline, with their prize pools" },
        { src: "/products/ai-contest/02.webp", alt: "A contest page: deadline in your time zone, time left and prize pool" },
        { src: "/products/ai-contest/03.webp", alt: "Contests by topic, like AI agent competitions" },
        { src: "/products/ai-contest/04.webp", alt: "Put every deadline in your calendar" },
        { src: "/products/ai-contest/05.webp", alt: "Where the contests come from and what gets checked" },
      ],
      intro: [
        "Looking for an AI competition or hackathon you can still enter?",
        "AI Contest puts the open ones from all over the world in one place, sorted by deadline: what each pays, when it closes and who can enter, checked on its official site.",
      ],
      sections: [
        {
          title: "Every open contest, in one list",
          points: [
            "Sorted by deadline, shown in your time zone, with the time left.",
            "Filter by topic (AI agents, LLMs, AI film, music, games, coding, robotics), by platform, or for students only.",
            "New contests every week, and a deadline calendar for Google, Apple or Outlook.",
          ],
        },
        {
          title: "Checked before it goes up",
          points: [
            "Prize totals, currency and each place; credits and memberships don't count as cash.",
            "Dates, eligibility and the organizer are checked against the official rules, and again every day.",
            "Contests with entry fees, crypto-only prizes or unknown organizers are left out.",
          ],
        },
        {
          title: "Made to work with your AI",
          points: [
            "Every listing has a brief you can paste into your AI chat.",
            "AI assistants can read every open contest through its free MCP server or llms.txt.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Reference, Education" },
        { label: "Compatibility", value: "Any modern web browser, on phone or computer" },
        { label: "Languages", value: "English, Chinese" },
        { label: "Price", value: "Free" },
        { label: "Account", value: "None needed" },
      ],
    },
  },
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
    listing: {
      subtitle: "The right TV or monitor size for where you sit",
      price: "Free · Website, no download",
      account: "You do not need an account to use it.",
      facts: [
        { label: "Platform", value: "Web", note: "Any browser" },
        { label: "Prices", value: "3×", note: "Checked a day" },
        { label: "Stores", value: "5", note: "Amazon, Best Buy and more" },
        { label: "Languages", value: "2", note: "English, Chinese" },
        { label: "Account", value: "None", note: "No sign-in" },
      ],
      screenshotSize: { width: 485, height: 992 },
      screenshots: [
        { src: "/products/my-screen-size-calculator/01-tv-size.webp", alt: "Set how far you sit and see the TV size that fits, drawn to scale" },
        { src: "/products/my-screen-size-calculator/02-tv-picks.webp", alt: "TVs worth buying at that size, with a score and today's lowest price" },
        { src: "/products/my-screen-size-calculator/03-tv-detail.webp", alt: "One TV checked against your distance, your stand or wall, and what you watch" },
        { src: "/products/my-screen-size-calculator/04-monitor-size.webp", alt: "Set your desk distance and see how sharp a monitor needs to be" },
        { src: "/products/my-screen-size-calculator/05-monitor-picks.webp", alt: "Monitors ranked for your desk, from Top to Value and Saver" },
      ],
      intro: [
        "How big a TV should you buy for your couch? Which monitor will look sharp from your chair?",
        "My Screen Size Calculator answers both. Set how far you sit and it works out the right size from the viewing angles cinemas are built to, then shows the models worth buying at that size, with today's prices.",
      ],
      sections: [
        {
          title: "The right TV size for your room",
          points: [
            "Set your viewing distance in feet, meters or steps and see the size drawn to scale on your wall or stand.",
            "Sizes follow the SMPTE (30°) and THX (36°) viewing angles used for cinemas.",
          ],
        },
        {
          title: "Which TV to buy",
          points: [
            "TVs at your size in three tiers: OLED and RGB Mini-LED, Mini-LED, and regular 4K.",
            "Pick what you watch most, like movies at night or daytime in a bright room, and the list re-sorts.",
            "Each model has a score and its lowest price today, with the other sizes of the same TV.",
          ],
        },
        {
          title: "Before you buy",
          points: [
            "Checks whether the TV's feet fit your stand and what a wall mount needs.",
            "Price history and prices by store, so you can see whether today's price is a good one.",
          ],
        },
        {
          title: "Monitors for your desk",
          points: [
            "Set how far your eyes are from the screen and see the pixel density (PPI) it needs to look sharp.",
            "Monitors ranked for what you do: a bit of everything, fast games, story games and movies, work and coding, or photo and video.",
            "Each model is marked Sharp, Fine or Soft for your distance, with a check that a monitor arm can hold it.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "Prices come from Amazon, Best Buy, the maker's own store, Walmart and P.C. Richard, checked three times a day.",
            "Some store links are affiliate links. The ranking is never paid for.",
            "In English and Chinese, free, with no account.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Shopping, Reference" },
        { label: "Compatibility", value: "Any modern web browser, on phone or computer" },
        { label: "Languages", value: "English, Chinese" },
        { label: "Price", value: "Free" },
        { label: "Account", value: "None needed" },
      ],
    },
  },
  {
    slug: "little-field-guide",
    icon: "/products/little-field-guide.png",
    added: "2026-11-27",
    name: "Little Field Guide:Learn in 3D",
    kind: "app",
    tagline: "From ants to aircraft carriers: 320+ animals and 49 vehicles in real-size 3D.",
    description:
      "Little Field Guide puts the world side by side at real size. Meet 320+ animals and 49 vehicles in detailed 3D: dinosaurs, dogs, ocean life, bugs and spiders, ships, planes, trains and diggers. Learn real facts about each one in nine languages, compare any two, and send a one-tap 3D parade to your TV. Free with ads, no account needed.",
    status: "live",
    links: {
      appStore: "https://apps.apple.com/app/id6835717538",
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.littlefieldguide",
    },
    packageName: "com.lnfcommerce.littlefieldguide",
    extraData: [
      "Favorites count: when you tap the heart on an animal, the app sends a random install number and the animal's ID to our server so we can show how many people have favorited it. The number is not linked to your name, account, device ID or advertising ID.",
      "Notifications (optional): if you turn on notifications, the app sends an anonymous Apple or Google push token along with your random install number, chosen language, time zone offset, app version and notification topic choices to our server so we can send only the updates and reminders you opted into. It is not linked to your personal identity, is never used for advertising, and stops being used and is removed when you turn notifications off in Settings or uninstall the app.",
      "Ads: the free version shows ads through Google AdMob. A one-time purchase removes them.",
    ],
    listing: {
      subtitle: "Real-size comparison and a parade for your TV",
      price: "Free · Offers In-App Purchases",
      account: "You do not need an account to use it.",
      schemaCategory: "EducationalApplication",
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
        "Little Field Guide puts the world side by side at real size. Meet 320+ animals and 49 vehicles in detailed 3D: dinosaurs, dogs, ocean life, bugs and spiders, ships, planes, trains and diggers. Learn real facts about each one, compare any two, then tap once to send a 3D parade to your TV.",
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
            "Optional notifications (new models, discovery picks, weekend reminders and announcements), off until you turn them on.",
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
    status: "live", // web app and Google Play are live; the App Store listing is not public yet
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=app.breezebiz.provider",
    },
    packageName: "app.breezebiz.provider",
    website: "https://breezebiz.app",
    privacyUrl: "https://breezebiz.app/privacy",
    termsUrl: "https://breezebiz.app/terms",
    deleteAccountUrl: "https://breezebiz.app/delete-account",
    supportEmail: "support@breezebiz.app",
    listing: {
      subtitle: "Get booked. Get paid. Get back to work.",
      price: "Free to start · BreezeBiz Pro subscription",
      comingSoon: ["appStore"],
      schemaCategory: "BusinessApplication",
      facts: [
        { label: "Rating", value: "3+", note: "Users interact" },
        { label: "Category", value: "Business", note: "Small shops" },
        { label: "Languages", value: "2", note: "English, Chinese" },
        { label: "Ads", value: "None", note: "No ads" },
        { label: "Pro", value: "30 days", note: "Free for new shops" },
      ],
      screenshotSize: { width: 660, height: 1173 },
      screenshots: [
        { src: "/products/breezebiz/01-today.webp", alt: "Your whole day, one screen: today's bookings, money in and what's still unpaid" },
        { src: "/products/breezebiz/02-new-bill.webp", alt: "Ring up a sale in seconds: tap services from your menu, tips built in" },
        { src: "/products/breezebiz/03-assistant.webp", alt: "Just tell your assistant: it drafts bookings and bills, you approve each one" },
        { src: "/products/breezebiz/04-bookings.webp", alt: "Every booking in one place: phone calls, walk-ins and online bookings" },
        { src: "/products/breezebiz/05-customer.webp", alt: "Remember every regular: visits, notes and how they like it" },
        { src: "/products/breezebiz/06-receipt.webp", alt: "Clean receipts they can keep, shared by text, link or image" },
        { src: "/products/breezebiz/07-shop-page.webp", alt: "A shop page that takes bookings, with your services, hours and a Book button" },
        { src: "/products/breezebiz/08-my-shop.webp", alt: "Your business card, always on you: show the QR code or send the link" },
      ],
      intro: [
        "BreezeBiz is the app for one-person shops: nail techs and salons, home chefs, resellers, repair pros, cleaners and other small businesses.",
        "Take bookings, sell your goods or your weekly menu, send bills and keep your books, all from your phone. Your customers book and order from your shop page without downloading anything.",
      ],
      sections: [
        {
          title: "Your own shop page",
          points: [
            "Your services, products or weekly menu, with photos and prices, at one link.",
            "Customers book and order right there, with no app to install.",
            "Add a second language and your page is translated for you.",
          ],
        },
        {
          title: "Bookings without the back-and-forth",
          points: [
            "Customers pick an open time themselves; phone bookings go on the same calendar.",
            "See your day at a glance, with how long each visit takes.",
            "Block off a day you're out in one tap.",
          ],
        },
        {
          title: "Sell goods and home cooking",
          points: [
            "Products with sizes, colors and stock, with checkout for shipping or pickup.",
            "A weekly menu with a pickup day, an order cutoff and dish counts that stop selling when they're gone.",
          ],
        },
        {
          title: "Bills and payments in seconds",
          points: [
            "Tap items from your price list or type in anything else. Tips are built in.",
            "Text the bill with your Zelle, Venmo or cash details, then mark it paid in one tap or leave it open.",
            "Snap a photo of a handwritten order and BreezeBiz types it in.",
          ],
        },
        {
          title: "Remember every regular",
          points: [
            "Your customer list builds itself from your bills and bookings.",
            "Visit history, total spent and what they still owe, with private notes and photos of past work.",
            "One message thread per customer, next to their orders. You can block anyone.",
          ],
        },
        {
          title: "Your shop assistant",
          points: [
            "Type or hold to talk, and it drafts the booking, bill or note for you to confirm.",
            "Snap your price list and it sets up your menu.",
            "50 requests a month on the free plan.",
          ],
        },
        {
          title: "Money and reports",
          points: [
            "Today's total, unpaid bills and tips at a glance.",
            "Log expenses next to your sales and export your books to CSV any time.",
            "On a foldable or tablet, your list and the details sit side by side.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "No ads, and your data is never sold.",
            "Getting found on Google, staff logins and quote requests with deposits are part of BreezeBiz Pro. New shops get Pro free for 30 days.",
            "Use it in the app on Android or in your browser at breezebiz.app. The iPhone app is coming soon.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Business" },
        { label: "Compatibility", value: "Android · Web browser · iPhone coming soon" },
        { label: "Languages", value: "English, Chinese" },
        { label: "Content rating", value: "3+ (Users Interact)" },
        { label: "Price", value: "Free; BreezeBiz Pro is a subscription" },
      ],
    },
  },
  {
    slug: "qbouncy-kingdom",
    icon: "/products/qbouncy-kingdom.png",
    added: "2026-10-13",
    name: "QBouncy Kingdom",
    kind: "game",
    tagline: "Link fruits and win the kingdom back from the Gray Fog.",
    description:
      "QBouncy Kingdom is a link-and-match puzzle game. Draw a line through three or more fruits of the same kind, in any of eight directions, to pop them. Long chains earn power-ups, and gray fog tiles stand in your way. Win the kingdom back from the Fog King across 100 levels in five worlds. Free to play, no account needed, and it works offline.",
    status: "live",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.qkingdom",
    },
    packageName: "com.lnfcommerce.qkingdom",
    listing: {
      subtitle: "Link 3+ fruits to pop them",
      price: "Free · Contains ads",
      account: "You do not need an account to play.",
      schemaCategory: "GameApplication",
      facts: [
        { label: "Rating", value: "E", note: "Everyone" },
        { label: "Category", value: "Puzzle", note: "Match 3" },
        { label: "Levels", value: "100", note: "In 5 worlds" },
        { label: "Purchases", value: "None", note: "100% free" },
        { label: "Account", value: "None", note: "Plays offline" },
      ],
      screenshotSize: { width: 438, height: 779 },
      screenshots: [
        { src: "/products/qbouncy-kingdom/01-title.webp", alt: "The QBouncy Kingdom title screen with the fruit friends" },
        { src: "/products/qbouncy-kingdom/02-link.webp", alt: "Linking a line of strawberries across the board" },
        { src: "/products/qbouncy-kingdom/03-map.webp", alt: "The world map with the first ten levels" },
        { src: "/products/qbouncy-kingdom/04-board.webp", alt: "A full board of fruit with power-ups below" },
        { src: "/products/qbouncy-kingdom/05-fog-king.webp", alt: "The Fog King claims the kingdom for the gray fog" },
      ],
      intro: [
        "The Fog King has covered the kingdom in gray fog. Link fruits to pop them, clear the fog and win the kingdom back.",
        "Draw a line through three or more matching fruits in any of eight directions. The longer the chain, the bigger the pop.",
      ],
      sections: [
        {
          title: "How to play",
          points: [
            "Link 3 or more of the same fruit, up, down, sideways or diagonally.",
            "Long chains earn power-ups that clear more of the board.",
            "Gray fog tiles block the way until you clear them.",
          ],
        },
        {
          title: "Five worlds, 100 levels",
          points: [
            "Frosting Meadow, Bubble Swamp, Ice Cream Peaks, Chocolate Factory and Gray Fog Castle.",
            "Meet Orangey, Sunny, Blu and Minty on the way, and stand up to the Fog King.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "100% free, with no in-app purchases. The game shows ads.",
            "No account and no sign-in. It plays offline.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Puzzle" },
        { label: "Compatibility", value: "Android 7.0 or later" },
        { label: "Content rating", value: "Everyone" },
        { label: "Price", value: "Free" },
        { label: "In-app purchases", value: "None" },
      ],
    },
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
      appStore: "https://apps.apple.com/app/id6828141710",
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.timbersiege",
    },
    packageName: "com.lnfcommerce.timbersiege",
    extraData: [
      "Anonymous play statistics (game opened, time played, ads watched) sent to our own server. They are not linked to your name or account.",
      "Online co-op: while you play with friends, a room code, your hero choice and the live game state are relayed through our game server.",
      "Optional save code: if you create one, your game progress is stored on our server under that code so you can restore it on another device.",
    ],
    listing: {
      subtitle: "Chop by day, build towers, survive the night",
      price: "Free · Contains ads",
      account: "You do not need an account to play.",
      schemaCategory: "GameApplication",
      facts: [
        { label: "Rating", value: "E10+", note: "Everyone 10+" },
        { label: "Category", value: "Strategy", note: "Tower defense" },
        { label: "Heroes", value: "6", note: "Each with a skill" },
        { label: "Levels", value: "10", note: "Plus endless mode" },
        { label: "Co-op", value: "Online", note: "Join by room code" },
      ],
      screenshotSize: { width: 1043, height: 587 },
      screenshots: [
        { src: "/products/timber-siege/01-survive-the-night.webp", alt: "Survive the night: towers hold off a wave of beasts" },
        { src: "/products/timber-siege/02-chop-by-day.webp", alt: "Chop by day: gathering wood for the night ahead" },
        { src: "/products/timber-siege/03-build-your-base.webp", alt: "Build your base: placing towers around the lodge" },
        { src: "/products/timber-siege/04-beast-king.webp", alt: "Defeat the Beast King" },
        { src: "/products/timber-siege/05-hero-skills.webp", alt: "Unleash hero skills" },
        { src: "/products/timber-siege/06-power-up.webp", alt: "Pick a power-up at dawn" },
        { src: "/products/timber-siege/07-heroes.webp", alt: "Six cute heroes to choose from" },
      ],
      intro: [
        "By day, chop wood and build. By night, hold your lodge against waves of beasts until the sun comes up.",
        "Timber Siege mixes tower defense with action: place towers, fix your fence and fight alongside them with your hero, alone or with friends in online co-op.",
      ],
      sections: [
        {
          title: "Day and night",
          points: [
            "Gather wood by day, then build towers and walls before dark.",
            "Survive each night's wave, then pick a power-up at dawn.",
            "Take on the Beast King boss.",
          ],
        },
        {
          title: "Six heroes",
          points: [
            "Shiba Lumberjack, Astro Cat, Chef Panda, Coder Penguin, Dino Kid and Hamster Knight, each with a hero skill.",
            "Simple one-finger drag controls, in a felt-toy art style.",
          ],
        },
        {
          title: "Ways to play",
          points: [
            "10 levels, an endless mode, and a daily challenge with a leaderboard.",
            "Online co-op: share a room code and defend the lodge together.",
          ],
        },
        {
          title: "Good to know",
          points: [
            "Free to play. Ads show now and then between levels, and some rewards come from ads you choose to watch.",
            "No account needed. An optional save code moves your progress to another device.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Strategy" },
        { label: "Compatibility", value: "iPhone with iOS 15 or later · Android" },
        { label: "Content rating", value: "9+ on the App Store, Everyone 10+ on Google Play (Fantasy Violence, Users Interact)" },
        { label: "Price", value: "Free" },
        { label: "Ads", value: "Yes, including optional rewarded ads" },
      ],
    },
  },
  {
    slug: "tables-set",
    icon: "/products/tables-set.png",
    added: "2026-11-20",
    name: "Table's Set",
    kind: "game",
    tagline: "Play Mahjong and Hold'em together—no tiles or chips needed.",
    description:
      "Table's Set turns your phones into a full set of tiles, cards and play-for-fun chips when friends gather around a table. Host a 4-player Mahjong match or a 2-to-9-player Texas Hold'em table, let everyone scan a QR code or enter a 4-character room code to take their seat in the browser, and optionally place a tablet or TV in the middle as a shared table screen. Includes solo practice with computer players, a built-in hand and tenpai guide, spoken tile calls, optional peer-to-peer voice chat, and an offline scorekeeper for physical Mahjong sets. In English and Chinese. Free to play, with virtual chips that have no cash value.",
    status: "live",
    links: {
      appStore: "https://apps.apple.com/app/id6837848686",
      googlePlay: "https://play.google.com/store/apps/details?id=com.lnfcommerce.tablesset",
    },
    packageName: "com.lnfcommerce.tablesset",
    website: "https://tablesset.lnfcommerce.com",
    extraData: [
      "Live table play: while you are in a room, your table display name, seat, room code and live hand state are relayed through our game server so everyone at the table stays in sync.",
      "Optional account: you can play as a guest, or sign in with email, Google or Apple to keep your display name and saved player nicknames across devices. You can delete your account at any time inside the app (Account → Delete Account).",
      "Optional voice chat: if you join table voice chat, audio streams peer-to-peer between players in the room over WebRTC and is not recorded or stored by us.",
    ],
    listing: {
      subtitle: "Mahjong and Hold'em around one table",
      price: "Free · No purchases",
      schemaCategory: "GameApplication",
      facts: [
        { label: "Age", value: "17+", note: "Years old" },
        { label: "Category", value: "Card", note: "Mahjong, Hold'em" },
        { label: "Players", value: "2–9", note: "Mahjong seats 4" },
        { label: "Languages", value: "2", note: "English, Chinese" },
        { label: "Join", value: "QR", note: "Or a room code" },
      ],
      screenshotSize: { width: 438, height: 779 },
      screenshots: [
        { src: "/products/tables-set/01-home.webp", alt: "Pick Mahjong or Texas Hold'em, open a table or try it alone" },
        { src: "/products/tables-set/02-mahjong.webp", alt: "Your Mahjong hand on your phone" },
        { src: "/products/tables-set/03-seats.webp", alt: "A room code and seats around the table" },
        { src: "/products/tables-set/04-scorekeeper.webp", alt: "The Mahjong scorekeeper for a physical set" },
        { src: "/products/tables-set/05-holdem.webp", alt: "A Texas Hold'em hand with blinds and bets" },
      ],
      intro: [
        "Friends at the table, but no tiles or cards? Table's Set turns everyone's phone into their own hand.",
        "Host Mahjong or Texas Hold'em, and friends join by scanning a QR code or typing a 4-character room code, even in a phone's web browser.",
      ],
      sections: [
        {
          title: "One table, every phone",
          points: [
            "Hands stay private on each phone, and the server does the shuffling.",
            "Put an iPad or laptop in the middle as a shared table screen if you like.",
          ],
        },
        {
          title: "Mahjong",
          points: [
            "North American push-and-win rules, with tenpai hints and spoken calls.",
            "A scorekeeper that works offline, for nights with a physical set.",
          ],
        },
        {
          title: "Texas Hold'em",
          points: ["No-Limit Hold'em for 2 to 9 players, with blinds and side pots handled for you."],
        },
        {
          title: "Good to know",
          points: [
            "Practice alone against computer players.",
            "Chips are for fun only: they can't be bought, won as prizes or cashed out.",
            "Play as a guest, or sign in to keep your name across devices. In English and Chinese.",
          ],
        },
      ],
      information: [
        { label: "Provider", value: "LNF COMMERCE INC" },
        { label: "Category", value: "Card" },
        { label: "Compatibility", value: "iPhone and iPad with iOS 15 or later · Android · Web browser" },
        { label: "Languages", value: "English, Chinese" },
        { label: "Content rating", value: "17+ on the App Store, Teen on Google Play (simulated gambling)" },
        { label: "Price", value: "Free, no in-app purchases" },
      ],
    },
  },
  {
    slug: "loop-walker",
    icon: "/products/loop-walker.png",
    added: "2026-12-20",
    name: "Loop Walker",
    kind: "app",
    tagline: "A new loop from home on every walk, back around the time you chose.",
    description:
      "Loop Walker (Loop Walker: Dog Walks on the App Store) is a walking app for dogs and other pets. Every walk is a new loop from home that gets you back around the time you chose. It speaks the turns, so you can keep your phone in your pocket, and the plan adapts when you stop along the way.",
    status: "coming-soon", // iOS and Android builds are in testing; no public store listing yet
    links: {},
    packageName: "com.lnfcommerce.loopwalker",
    // Its policy is hosted on this site: app/apps/[slug]/privacy, components/policies/LoopWalkerPrivacy.tsx.
    privacyUrl: "https://lnfcommerce.com/apps/loop-walker/privacy",
    extraData: [
      "Location: only during a walk you start, to plan the loop, give directions and record the route. Nothing runs in the background between walks.",
      "Pets, walks, photos and places stay on your phone, and are shared with your household only if you sign in.",
      "Friends on the map and dog park counting are off until you turn them on. Positions shown to friends are deleted when the walk ends, and dog park counts drop off after 90 seconds.",
      "You can delete your account in the app: Settings › Delete account.",
    ],
  },
];

/** Everything that is live on the site: drafts are left out. */
export const products: Product[] = allProducts.filter((p) => !p.draft);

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
