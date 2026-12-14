/* ============================================================
   CAM DYER SITE SETTINGS — this is the only file you edit.
   After editing, drag the whole folder onto your Netlify
   project's "Deploys" page to publish the update.
   ============================================================ */
window.SITE = {
  // Links (paste the full https:// address between the quotes)
  gofundme:  "https://gofund.me/92f08a1c0",
  instagram: "https://www.instagram.com/whytheyhatec/",
  tiktok:    "https://www.tiktok.com/@whytheyhatecj",
  facebook:  "",   // e.g. "https://www.facebook.com/camdyer"

  // YouTube: paste Cam's channel ID (starts with "UC...").
  // Once it's here, every video Cam uploads shows on the site automatically.
  youtube: "https://www.youtube.com/@camdyer8",
  youtubeChannelId: "UClAGJx7ALWgqb3xagr3TpMw",
  youtubeFeatured: "3XjtAJ0LrI0",
  youtubeFeaturedTitle: "Latest from Cam",   // video shown in the YouTube box (change to feature a newer one)

  // 1,000-POINT WATCH: Cam's points and games THIS season (2026-27).
  // Update after every game. When his career total hits 1,000 the
  // "Certified Bucket" badge turns on at the top of the site automatically.
  seniorPoints: 89,
  seniorGames: 8,


  // PRO PROFILE: email scouts/agents should use (leave "" to hide)
  contactEmail: "",

  // FUNDRAISING STEPS shown under the donate button: [amount, "what it pays for"]
  // A step gets a green check once "raised" reaches it. Change to the real costs.
  milestones: [
    [1000, "Roster spot deposit for Portugal"],
    [3000, "Portugal trip & flights"],
    [4500, "Pro tryouts & exposure camps"],
    [6000, "Game film, tape & travel after graduation"],
  ],

  // WORDS OF SUPPORT from GoFundMe donors (section stays hidden until you add one)
  quotes: [
    // { name: "Aunt Lisa", text: "So proud of you Cam — go get it!" },
  ],

  // EXTRA PHOTOS: copy the photo into the photos folder, then add a line.
  // era is one of: "brockport", "niagara", "uprep", "summer"
  // Add  hero: true  to also put a solo photo of Cam in the rotating top image.
  // Add  date: "YYYY-MM-DD"  (game/shoot date). Brockport shows only the last month of dated photos; older ones sit behind "More photos".
  // { file: "photos/new-pic.jpg", era: "brockport", caption: "Senior night", date: "2027-02-06", hero: true },
  photos: [
    // { file: "photos/senior-night.jpg", era: "brockport", caption: "Senior night" },
  ],


  // ===== ADVERTISING =====
  // Direct ads you sell yourself. slot is where it shows:
  //   "top"   = wide banner under the main photo      (best size 1940x250 or 970x125)
  //   "mid"   = wide banner above the schedule         (same size)
  //   "lower" = banner above the message wall         (wide, or size:"square" for 672x560)
  // Put the ad image in the photos folder, then add a line like:
  // { slot: "top", image: "photos/ad-joes-pizza.jpg", link: "https://joespizza.com", sponsor: "Joe's Pizza" },
  ads: [
  ],

  // Google AdSense (optional, after Google approves the site). Any slot without a
  // direct ad above shows an AdSense ad instead.
  adsense: {
    client: "",          // e.g. "ca-pub-1234567890123456"
    slots: {             // ad unit IDs from your AdSense account
      // top: "1111111111", mid: "2222222222", lower: "3333333333",
    },
  },

  // SPONSORS wall near the bottom of the page
  sponsorEmail: "",      // where businesses reach you about sponsoring
  sponsors: [
    // { name: "Joe's Pizza", logo: "photos/sponsor-joes.png", link: "https://joespizza.com", tier: "Gold" },
  ],

  // Amount raised on GoFundMe so far (number only, 0 hides the progress bar)
  raised: 1600,

  // GoFundMe goal (number only)
  goal: 6000,

  // CAM'S STATS + BOX SCORE for each game (shows next to the score on the schedule).
  // Cam's senior points/games for the 1,000 countdown are added up from here automatically.
  games: {
    g01: { pts: 13, reb: 2, ast: 2, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/suny-delhi/boxscore/12853" },
    g02: { pts: 16, reb: 6, ast: 1, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/suny-canton/boxscore/12854" },
    g03: { pts: 15, reb: 5, ast: 2, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/buffalo-state/boxscore/12855" },
    g04: { pts: 8, reb: 7, ast: 4, stl: 3, blk: 5, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/oswego-state/boxscore/12856" },
    g05: { pts: 5, reb: 6, ast: 3, stl: 5, blk: 1, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/cortland/boxscore/12857" },
    g06: { pts: 10, reb: 5, ast: 0, stl: 2, blk: 1, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/st-lawrence-university/boxscore/12858" },
    g07: { pts: 10, reb: 4, ast: 0, stl: 1, blk: 2, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/penn-state-behrend/boxscore/12859" },  // 1,000th career point
    g08: { pts: 12, reb: 10, ast: 2, stl: 1, blk: 4, box: "https://gobrockport.com/sports/mens-basketball/stats/2026-2027/hilbert-college/boxscore/12860" },
  },

  // CURRENT SEASON TOTALS (2026-27) — copy from gobrockport.com/sports/mens-basketball/stats/2026-2027
  // after each game. Every season stat on the page (hero, bar chart, Pro Profile, Journey) is computed from this.
  season: { label: "2026–27", record: "6-2", gp: 8, gs: 8, min: 191, pts: 89, reb: 45, ast: 14, stl: 17, blk: 16, to: 16,
            fgm: 29, fga: 72, tpm: 4, tpa: 18, ftm: 27, fta: 38, asOf: "Dec 12, 2026" },

  // HIGHLIGHT VIDEOS (hosted on YouTube to save site bandwidth).
  // games: which schedule rows get a "▶ Highlights" link. youtube = full video ID, short = Shorts ID.
  highlights: [
    { title: "First 4 games · 4-0 start", games: ["g01","g02","g03","g04"],
      youtube: "o4dJy_2jsgg", short: "" },
    { title: "Road to Overseas Day 5 & 6 · Cortland + St. Lawrence", games: ["g05","g06"],
      youtube: "3XjtAJ0LrI0", short: "" },
    { title: "Road to Overseas Games 7 & 8 · Behrend + Hilbert", games: ["g07","g08"],
      youtube: "Kw-Sks6kv_k", short: "" },
  ],

  // Final scores. Game numbers match the schedule (g01 = first game).
  results: {
    g01: "W 80-67",
    g02: "W 92-76",
    g03: "W 72-68",
    g04: "W 76-69",
    g05: "W 72-61",
    g06: "W 66-57",
    g07: "L 44-74",
    g08: "L 70-92",
  },

  // Vlogs hosted on this site. Newest games show first automatically.
  // For a YouTube video use:  youtube: "VIDEO_ID"  instead of file/poster.
  // Highlight reels on the Pro Profile, grouped by school.
  // school: "brockport" | "niagara" | "redrock" | "dixie" | "aau" | "uprep"
  // Use ONE of: file: "photos/clip.mp4" | youtube: "VIDEO_ID" | facebook: "https://www.facebook.com/.../videos/123/" | instagram: "REEL_CODE"
  // thumb is optional (an image in photos/).  Example:
  // { school: "dixie", title: "Dixie High senior highlights", youtube: "abc123", thumb: "dixie-8.jpg" },
  reels: [
  ],

  // ---------- MERCH / SHOP ----------
  // store: link to the whole store (Fourthwall etc.). Leave "" until the store is live —
  // buttons then say "Coming soon · Get notified". Give an item its own url to link it directly.
  store: "",

  // HOW PEOPLE PAY after they place an order (fill in any you use, leave others "").
  // cashapp: "$YourCashtag"   venmo: "Your-Venmo-Username"   paypal: "YourPayPalMeName"   zelle: "phone or email"
  pay: { cashapp: "$ewing82", venmo: "", paypal: "", zelle: "" },
  merch: [
    // order: true = people order right on the site (pick color + size, then pay).
    // Orders + counts by size/color: camrondyer.com/orders.html (passcode = ORDERS_PASSCODE in Netlify).
    { name: "1,000 Point Scorer Hoodie", price: "$70", tag: "1K Club", order: true,
      photo: "photos/merch/hoodie1k-front.jpg", photo2: "photos/merch/hoodie1k-back.jpg",
      desc: "Celebrating Cam's 1,000 college career points: 598 at SUNY Niagara and 402+ at Brockport on the front. DYER #8 and 4 Generations of Hoops on the back.",
      colors: [
        { name: "Black", hex: "#111111", photo: "photos/merch/hoodie1k-front.jpg", photo2: "photos/merch/hoodie1k-back.jpg" },
        { name: "White", hex: "#f2f2ee", photo: "photos/merch/hoodie1k-white-front.jpg", photo2: "photos/merch/hoodie1k-white-back.jpg" },
        { name: "Brockport Green", hex: "#0b5d3b", photo: "photos/merch/hoodie1k-green-front.jpg", photo2: "photos/merch/hoodie1k-green-back.jpg" },
      ],
      sizes: ["S","M","L","XL","2XL","3XL"], url: "" },
    { hidden: true, name: "Road to Overseas Hoodie", price: "$55", tag: "New",
      photo: "photos/merch/hoodie-front.jpg", photo2: "photos/merch/hoodie-back.jpg",
      desc: "Gold #8 on the chest, every stop of Cam's journey on the back, Certified Bucket down the sleeve. Heavyweight and warm.",
      sizes: ["S","M","L","XL","2XL","3XL"], url: "" },
    { hidden: true, name: "Dyer 8 Tee", price: "$30",
      photo: "photos/merch/tee-front.jpg", photo2: "photos/merch/tee-back.jpg",
      desc: "DYER and the gold #8 across the chest, the full Rochester-to-Portugal route on the back. Soft cotton.",
      sizes: ["S","M","L","XL","2XL","3XL"], url: "" },
    { hidden: true, name: "Certified Bucket 1K Tee", price: "$30", tag: "1K Club",
      photo: "photos/merch/bucket-front.jpg",
      desc: "The gold Certified Bucket seal for Cam's 1,000 college career points. Clean white tee.",
      sizes: ["S","M","L","XL","2XL","3XL"], url: "" },
    { hidden: true, name: "#8 Dyer Dad Hat", price: "$30",
      photo: "photos/merch/hat-front.jpg",
      desc: "Gold #8 badge and DYER embroidered on a black adjustable dad hat. One size fits most.",
      sizes: ["One size"], url: "" },
    { hidden: true, name: "Road to Overseas Sticker", price: "$5",
      photo: "photos/merch/sticker.jpg",
      desc: "Waterproof 3\" die-cut vinyl for your laptop, bottle or gym bag.",
      url: "" }
  ],

  vlogs: [
    { game: "g01", title: "Road to Overseas — Day 1",
      caption: "Season opener at SUNY Delhi: the drive, the locker room, warmups and the first W of senior year.",
      youtube: "soPv-YVN1cI" },
    { game: "g02", title: "Road to Overseas — Day 2",
      caption: "Suited up on the bus to Canton — pregame meal, getting ready, and then it's game time.",
      youtube: "oJGn1FrooAo" },
    { game: "g03", title: "Road to Overseas — Day 3",
      caption: "Buffalo State: morning check-in, shootaround in an empty gym, then the locker room after a 72-68 win.",
      youtube: "klAAj0IAPqE" },
    { game: "g04", title: "Road to Overseas — Day 4",
      caption: "Home win over Oswego State: pregame talk in the locker room, both of Cam's buckets, then the postgame celebration as Brockport moves to 4-0.",
      youtube: "2GTDAsPwOhs" },
    { game: "g05", title: "Road to Overseas — Day 5",
      caption: "On the road at Cortland: morning check-in, then Cam's steals, assists, a three and a block in a 72-61 win.",
      poster: "photos/vlog-g05-cortland.jpg", youtube: "3XjtAJ0LrI0" },
    { game: "g06", title: "Road to Overseas — Day 6",
      caption: "Back home vs St. Lawrence: locker room, 10 points and 5 boards, and the postgame as Brockport moves to 6-0.",
      poster: "photos/vlog-g06-stlawrence.jpg", youtube: "3XjtAJ0LrI0" },
    { game: "g07", title: "Road to Overseas — Game 7",
      caption: "At Penn State Behrend: the bus to Erie, team meal and shootaround, and the night Cam scored his 1,000th career college point.",
      poster: "photos/vlog-g07-behrend.jpg", youtube: "Kw-Sks6kv_k" },
    // The NEWEST vlog is spotlighted under the top photo until a newer one is added.
    // feature: {...} (optional) overrides the spotlight's title/caption/poster.
    { game: "g08", title: "Road to Overseas — Game 8",
      caption: "At Hilbert the next day: team lunch, warmups, a 12-point, 10-rebound double-double and Cam's honest take after back-to-back losses.",
      poster: "photos/vlog-g08-hilbert.jpg", youtube: "Kw-Sks6kv_k",
      feature: { title: "Road to Overseas — Games 7 & 8", meta: "Dec 11–12 · at Penn State Behrend & Hilbert",
        caption: "Two road games in two days: Cam's 1,000th career point at Penn State Behrend, then a double-double at Hilbert and his honest take on back-to-back losses.",
        poster: "photos/vlog-g07-g08.jpg" } },
  ],

  // Favorite messages from the feedback form to show on the Hype Wall
  shoutouts: [
    // { name: "Coach Mike", react: "🔥", text: "Proud of you, keep grinding!" },
  ],
};
