/**
 * DEMO / SEED CONTENT
 * -------------------
 * Fictional films used (a) as the local fallback when no Sanity project is configured and
 * (b) as the source for `scripts/seed-sanity.ts`, which imports this content into a real
 * Sanity dataset. Production components never import this file — they go through `lib/data`.
 *
 * Ratings use a 0–5 scale in 0.5 steps (rendered as stars).
 * Images live in /public/demo (supplied design imagery + AI-generated stills).
 */

export interface SeedGenre {
  slug: string;
  title: string;
  description: string;
}

export interface SeedMovie {
  slug: string;
  title: string;
  releaseYear: number;
  genres: string[];
  runtime: number;
  synopsis: string;
  story: string[];
  director: string;
  cast: string[];
  /** Editorial fallback score, used only when the film has no scored reviews. */
  averageRating: number | null;
  featured: boolean;
  featuredOrder?: number;
  publishedAt: string;
  /** File name in /public/demo. Used for both poster and hero. */
  image: string;
  imageAlt: string;
}

export interface SeedReview {
  slug: string;
  movie: string;
  title: string;
  reviewerName: string;
  reviewExcerpt: string;
  reviewBody: string[];
  spoilerContent?: string[];
  storyRating: number;
  performancesRating: number;
  visualsRating: number;
  overallRating: number;
  publishedAt: string;
  featured?: boolean;
}

export const seedGenres: SeedGenre[] = [
  { slug: "drama", title: "Drama", description: "Character-driven stories of ordinary and extraordinary lives." },
  { slug: "comedy", title: "Comedy", description: "Wit, warmth and the absurd." },
  { slug: "thriller", title: "Thriller", description: "Tension, suspense and stakes that tighten scene by scene." },
  { slug: "sci-fi", title: "Sci-Fi", description: "Speculative worlds and the people who live in them." },
  { slug: "romance", title: "Romance", description: "Love stories, found and lost." },
  { slug: "adventure", title: "Adventure", description: "Journeys across landscapes, inner and outer." },
  { slug: "crime", title: "Crime", description: "Detectives, outlaws and the grey zones in between." },
  { slug: "horror", title: "Horror", description: "Dread, the uncanny and things in the dark." },
];

export const seedMovies: SeedMovie[] = [
  {
    slug: "the-quiet-harbor",
    title: "The Quiet Harbor",
    releaseYear: 2026,
    genres: ["drama"],
    runtime: 104,
    synopsis: "Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.",
    story: [
      "After decades away, Edith Calloway returns to Merrow Point to close up the lighthouse her father kept for forty years. The town is emptier than she remembers; the sea is exactly the same.",
      "In the lamp room she finds a tin of letters — never sent, salt-stained, addressed to people who still live along the harbour. Delivering them, one by one, draws her back into the life she left behind.",
      "Director Ines Varga shoots the coast in long, patient takes, letting weather and silence carry what the characters cannot say.",
    ],
    director: "Ines Varga",
    cast: ["Margit Holloway", "Daniel Okafor", "Rosa Lindqvist"],
    averageRating: null,
    featured: true,
    featuredOrder: 1,
    publishedAt: "2026-03-10T09:00:00Z",
    image: "the-quiet-harbor.png",
    imageAlt: "A woman in a dark coat stands on a stone pier at dusk, looking toward a lit lighthouse across the water.",
  },
  {
    slug: "one-stop-away",
    title: "One Stop Away",
    releaseYear: 2025,
    genres: ["comedy"],
    runtime: 96,
    synopsis: "Two retirees who meet at the same rural bus stop every morning decide, finally, to get on the bus.",
    story: [
      "Every morning at 8:40, Agnes and Walter wait at the coastal stop for a bus neither of them ever boards. They have argued about the weather, the council and the correct way to make tea for eleven years.",
      "When the route is scheduled for closure, they take the last week of service all the way to the end of the line — and discover that neither has been entirely honest about why they kept coming back.",
    ],
    director: "Hannah Ostrowski",
    cast: ["Brenda Kells", "Malcolm Rae"],
    averageRating: null,
    featured: false,
    publishedAt: "2025-07-04T09:00:00Z",
    image: "one-stop-away.jpg",
    imageAlt: "An elderly couple sit side by side in a weathered green bus shelter on a coastal road.",
  },
  {
    slug: "lanterns-in-the-rain",
    title: "Lanterns in the Rain",
    releaseYear: 2025,
    genres: ["drama"],
    runtime: 112,
    synopsis: "During a week-long lantern festival, a lampmaker's daughter returns to the village she swore she'd never see again.",
    story: [
      "Lucía left the village of San Aurelio at nineteen, the night of a fire that closed her father's workshop. Fifteen years later, his illness brings her back for the festival he has never missed.",
      "Between rain showers and paper lanterns, the film unpicks a family's long silence with remarkable delicacy.",
    ],
    director: "Clara Mendez",
    cast: ["Inés Calvo", "Tomás Ibarra"],
    averageRating: null,
    featured: true,
    featuredOrder: 2,
    publishedAt: "2025-10-12T09:00:00Z",
    image: "lanterns-in-the-rain.jpg",
    imageAlt: "A woman stands in a narrow rain-wet alley beneath glowing paper lanterns at blue hour.",
  },
  {
    slug: "the-evening-ferry",
    title: "The Evening Ferry",
    releaseYear: 2024,
    genres: ["drama"],
    runtime: 99,
    synopsis: "Strangers on the last crossing of the night share the stories that brought them aboard.",
    story: [
      "The 9:15 ferry from Kerrow to the islands carries the same handful of passengers every night: a nurse coming off shift, a fisherman's widow, a teenager running away and the deckhand who has seen it all.",
      "Told in real time across a single crossing, it is a small, luminous film about the people we only ever meet in passing.",
    ],
    director: "Callum Reid",
    cast: ["Fiona Grant", "Aidan Muir", "Isla Rennie"],
    averageRating: null,
    featured: false,
    publishedAt: "2024-08-23T09:00:00Z",
    image: "the-evening-ferry.jpg",
    imageAlt: "Two passengers stand at the railing of a ferry deck as the sun sets over the sea.",
  },
  {
    slug: "when-morning-comes",
    title: "When Morning Comes",
    releaseYear: 2024,
    genres: ["drama"],
    runtime: 108,
    synopsis: "A young man walks through his hometown at dawn on the day he is due to leave it for good.",
    story: [
      "Over a single morning, Matteo retraces the streets of the port town where he grew up, saying goodbye to places and people — some of whom don't know they are being said goodbye to.",
    ],
    director: "Giulia Ferraro",
    cast: ["Luca Benedetti", "Sara Conti"],
    averageRating: null,
    featured: false,
    publishedAt: "2024-05-17T09:00:00Z",
    image: "when-morning-comes.jpg",
    imageAlt: "A young man in a dark coat walks down a cobblestone street toward a harbour at dawn.",
  },
  {
    slug: "table-for-two",
    title: "Table for Two",
    releaseYear: 2023,
    genres: ["comedy", "drama"],
    runtime: 94,
    synopsis: "A retired food critic and the young waitress who ruined his last review strike up an unlikely weekly lunch.",
    story: [
      "Bernard Hale wrote one scathing column too many. Now retired and alone, he keeps returning to the café that ended his career — mostly to argue with Nell, the waitress who served him that fateful meal.",
      "A gentle, very funny two-hander about appetite, pride and the second chances we're too stubborn to ask for.",
    ],
    director: "Hannah Ostrowski",
    cast: ["Bernard Keane", "Lily Achebe"],
    averageRating: null,
    featured: false,
    publishedAt: "2023-11-03T09:00:00Z",
    image: "table-for-two.jpg",
    imageAlt: "An older man and a young woman laugh over coffee at a café table beside a rainy window.",
  },
  {
    slug: "neon-requiem",
    title: "Neon Requiem",
    releaseYear: 2025,
    genres: ["thriller", "sci-fi"],
    runtime: 128,
    synopsis: "In a rain-drowned megacity, a memory broker discovers the recollections she sells belong to a man who officially never existed.",
    story: [
      "Kaia Moreno trades in other people's pasts — first kisses, childhood summers — siphoned, packaged and sold to the lonely rich of Upper Haven.",
      "A routine extraction surfaces a memory that should not exist: a murder, seen from the victim's eyes, in a district demolished decades ago. As Kaia digs, her own memories begin to rearrange themselves.",
    ],
    director: "Haruto Vance",
    cast: ["Lena Moreau", "Isaac Bell", "Tamsin Rhee"],
    averageRating: null,
    featured: false,
    publishedAt: "2025-02-02T09:00:00Z",
    image: "neon-requiem.jpg",
    imageAlt: "A lone figure with an umbrella in a rain-soaked alley lit by red and cyan neon.",
  },
  {
    slug: "salt-and-ember",
    title: "Salt and Ember",
    releaseYear: 2021,
    genres: ["romance", "drama"],
    runtime: 104,
    synopsis: "Two strangers stranded on a remote island after the last ferry of the season fall into a week-long romance.",
    story: [
      "Mara is a marine biologist counting seals; Julien is a chef scattering his father's ashes. Neither should be on the island when the ferries stop for winter.",
      "Over seven days of storms, borrowed sweaters and beach fires, they build something tender and temporary.",
    ],
    director: "Clara Mendez",
    cast: ["Aoife Byrne", "Julien Arcand"],
    averageRating: null,
    featured: false,
    publishedAt: "2021-09-14T09:00:00Z",
    image: "salt-and-ember.jpg",
    imageAlt: "A young couple sit beside a small beach bonfire at blue hour, sparks rising.",
  },
  {
    slug: "the-cartographers-daughter",
    title: "The Cartographer's Daughter",
    releaseYear: 2022,
    genres: ["adventure", "drama"],
    runtime: 141,
    synopsis: "Guided by her late father's unfinished map, a young surveyor crosses an uncharted range to find the valley he searched for all his life.",
    story: [
      "When cartographer Aurel Stan dies, he leaves his daughter Nadia a hand-drawn map of the Kharan range with one valley left blank.",
      "Nadia hires a reluctant local guide and sets out to finish it. The mountains, it turns out, have their own opinions about being measured.",
    ],
    director: "Tomasz Wren",
    cast: ["Sofia Antal", "Karim Haddad"],
    averageRating: null,
    featured: false,
    publishedAt: "2022-10-21T09:00:00Z",
    image: "the-cartographers-daughter.jpg",
    imageAlt: "A young woman on a mountain ridge holds an old paper map in golden-hour light.",
  },
  {
    slug: "static-bloom",
    title: "Static Bloom",
    releaseYear: 2025,
    genres: ["sci-fi"],
    runtime: 118,
    synopsis: "The sole botanist on a failing Martian colony races to coax life from alien soil before the last supply ship turns back.",
    story: [
      "When a blight wipes out her crop, Dr. Ruth Asante has ninety sols to grow something — anything — from soil that has never held life.",
    ],
    director: "Priya Navarro",
    cast: ["Adwoa Mensah", "Felix Strand"],
    averageRating: null,
    featured: false,
    publishedAt: "2025-04-18T09:00:00Z",
    image: "static-bloom.jpg",
    imageAlt: "A glowing geodesic greenhouse on a red desert planet at twilight, an astronaut walking toward it.",
  },
  {
    slug: "midnight-at-the-paloma",
    title: "Midnight at the Paloma",
    releaseYear: 2019,
    genres: ["crime", "thriller"],
    runtime: 116,
    synopsis: "A hotel detective in 1950s Havana has until dawn to solve a guest's disappearance before everyone else finds a more convenient answer.",
    story: [
      "Rafael Ortega has worked nights at the Hotel Paloma for eleven years. When an American heiress vanishes from a locked suite, he has one night to find her — and to decide whose side he is on.",
    ],
    director: "Luis Ferrer",
    cast: ["Mateo Rivas", "Grace Whitfield"],
    averageRating: null,
    featured: false,
    publishedAt: "2019-08-30T09:00:00Z",
    image: "midnight-at-the-paloma.jpg",
    imageAlt: "A detective in a fedora silhouetted in the doorway of an art-deco hotel lobby at midnight.",
  },
  {
    slug: "paper-kingdoms",
    title: "Paper Kingdoms",
    releaseYear: 2020,
    genres: ["comedy"],
    runtime: 98,
    synopsis: "A misanthropic bookseller's plan to close his failing shop is derailed by a teenage shoplifter who keeps coming back.",
    story: [
      "Gideon Pratt has decided his bookshop will close at the end of the month. Then sixteen-year-old Wren steals a copy of Middlemarch, returns it with notes in the margins, and steals another.",
    ],
    director: "Erik Solberg",
    cast: ["Oskar Dahl", "Freya Lund"],
    averageRating: null,
    featured: false,
    publishedAt: "2020-06-12T09:00:00Z",
    image: "paper-kingdoms.jpg",
    imageAlt: "A middle-aged man reads on a ladder in a sunlit, cluttered bookshop.",
  },
  {
    slug: "long-way-north",
    title: "Long Way North",
    releaseYear: 2018,
    genres: ["adventure", "comedy"],
    runtime: 107,
    synopsis: "Three estranged siblings drive their mother's ancient station wagon to the Arctic Circle to fulfil her last wish.",
    story: [
      "Their mother wanted to see the northern lights. She didn't make it. So the Lindgren siblings load her urn into the family car and head north.",
    ],
    director: "Erik Solberg",
    cast: ["Nils Aaberg", "Freya Lund", "Oskar Dahl"],
    averageRating: null,
    featured: false,
    publishedAt: "2018-12-07T09:00:00Z",
    image: "long-way-north.jpg",
    imageAlt: "A vintage station wagon on an empty snowy highway through a pine forest.",
  },
  {
    slug: "hollow-season",
    title: "Hollow Season",
    releaseYear: 2024,
    genres: ["horror"],
    runtime: 101,
    synopsis: "A family that inherits an isolated farmhouse discovers the previous owners never left — they simply stopped being seen.",
    story: [
      "The farm was a bargain, which should have been the first warning. The second was the fog that rolls through the corn every night at exactly 2:14 a.m.",
    ],
    director: "Maeve Corrigan",
    cast: ["Sarah Penhall", "Owen Brandt"],
    averageRating: null,
    featured: false,
    publishedAt: "2024-10-25T09:00:00Z",
    image: "hollow-season.jpg",
    imageAlt: "An isolated farmhouse with one lit window beyond a foggy cornfield at night.",
  },
  {
    slug: "the-last-projectionist",
    title: "The Last Projectionist",
    releaseYear: 2017,
    genres: ["drama"],
    runtime: 124,
    synopsis: "On the final night before his cinema goes digital, an elderly projectionist screens one last reel.",
    story: [
      "For fifty-two years, Anselmo Ricci has threaded every film shown at the Cinema Aurora. Tomorrow, a hard drive replaces him. Tonight he has one reel left: a print he has kept hidden since 1968.",
    ],
    director: "Giulia Ferraro",
    cast: ["Vittorio Sala", "Chiara Bassi"],
    averageRating: 4,
    featured: false,
    publishedAt: "2017-11-03T09:00:00Z",
    image: "the-last-projectionist.jpg",
    imageAlt: "An elderly projectionist beside a 35mm projector in a dusty booth lit by a beam of light.",
  },
  {
    slug: "brass-and-bone",
    title: "Brass & Bone",
    releaseYear: 2016,
    genres: ["crime", "drama"],
    runtime: 119,
    synopsis: "A jazz saxophonist moonlighting as a getaway driver must choose between one last heist and the record deal of his life.",
    story: [
      "Detroit, 1963. Calvin Reese plays the Blue Door six nights a week and drives for the Moretti crew on the seventh — until both lives ask for the same night.",
    ],
    director: "Andre Collins",
    cast: ["Marcus Hale", "Nina Castell"],
    averageRating: null,
    featured: false,
    publishedAt: "2016-05-20T09:00:00Z",
    image: "brass-and-bone.jpg",
    imageAlt: "A saxophonist plays under a single warm spotlight in a smoky jazz club.",
  },
  {
    slug: "tidewater",
    title: "Tidewater",
    releaseYear: 2015,
    genres: ["thriller"],
    runtime: 96,
    synopsis: "A coastguard volunteer stranded on a storm-bound island realises the survivor she rescued is lying about who he is.",
    story: [
      "When a trawler goes down off Skerry Head, Bryony Hale pulls a single survivor from the water. The storm cuts the island off for three days. By the second night she has found the gun.",
    ],
    director: "Callum Reid",
    cast: ["Fiona Grant", "Tobias Reyne"],
    averageRating: null,
    featured: false,
    publishedAt: "2015-03-13T09:00:00Z",
    image: "tidewater.jpg",
    imageAlt: "A figure in a yellow raincoat stands near the edge of storm-lashed coastal cliffs.",
  },
];

export const seedReviews: SeedReview[] = [
  {
    slug: "where-the-tide-keeps-secrets",
    movie: "the-quiet-harbor",
    title: "Where the tide keeps secrets",
    reviewerName: "Clara Bennett",
    reviewExcerpt: "With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper's daily rituals.",
    reviewBody: [
      "With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper's daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.",
    ],
    spoilerContent: [
      "The final letter is addressed to Edith herself — written by her father the night before he died. She reads it on the pier as the automated beacon flickers on for the first time, and the film ends without telling us what it says.",
    ],
    storyRating: 4.5,
    performancesRating: 4,
    visualsRating: 3.5,
    overallRating: 4,
    publishedAt: "2026-03-14T10:00:00Z",
    featured: true,
  },
  {
    slug: "one-stop-away-small-joys",
    movie: "one-stop-away",
    title: "Small joys at the end of the line",
    reviewerName: "Marcus Hale",
    reviewExcerpt: "A warm, wry comedy with two lead performances you'll want to sit beside for hours.",
    reviewBody: [
      "One Stop Away is the rare comedy that trusts its audience to laugh quietly. Kells and Rae bicker like an old married couple who have never so much as shared a cup of tea.",
      "The road trip in the final act is pure pleasure, every stop a small gift.",
    ],
    spoilerContent: [
      "Walter's reveal — that he has been taking the bus home every evening and walking back each morning just to wait with her — is the most romantic thing in any film this year.",
    ],
    storyRating: 4,
    performancesRating: 4.5,
    visualsRating: 3.5,
    overallRating: 4,
    publishedAt: "2025-07-08T10:00:00Z",
  },
  {
    slug: "lanterns-in-the-rain-light-and-memory",
    movie: "lanterns-in-the-rain",
    title: "Light, memory and a long silence",
    reviewerName: "Priya Raman",
    reviewExcerpt: "Gorgeous to look at and quietly wise, though its final act resolves a little too neatly.",
    reviewBody: [
      "Every frame of Lanterns in the Rain glows. Mendez turns a small family drama into something luminous.",
      "Only the tidy ending keeps it from greatness.",
    ],
    storyRating: 3,
    performancesRating: 3.5,
    visualsRating: 4.5,
    overallRating: 3.5,
    publishedAt: "2025-10-15T10:00:00Z",
  },
  {
    slug: "the-evening-ferry-passing-lives",
    movie: "the-evening-ferry",
    title: "Passing lives, beautifully observed",
    reviewerName: "Clara Bennett",
    reviewExcerpt: "A real-time chamber drama that makes a ninety-nine minute crossing feel like a lifetime.",
    reviewBody: [
      "Reid's camera never leaves the ferry, and we never want it to. Each passenger gets a story; none of them get a neat ending.",
    ],
    storyRating: 3.5,
    performancesRating: 4,
    visualsRating: 3.5,
    overallRating: 3.5,
    publishedAt: "2024-08-26T10:00:00Z",
  },
  {
    slug: "table-for-two-a-pleasant-lunch",
    movie: "table-for-two",
    title: "A pleasant lunch, if not a feast",
    reviewerName: "Jonah Whitley",
    reviewExcerpt: "Keane and Achebe make a lovely odd couple in a comedy that's warm rather than profound.",
    reviewBody: ["Table for Two won't change your life, but it might improve your afternoon."],
    storyRating: 2.5,
    performancesRating: 3.5,
    visualsRating: 3,
    overallRating: 3,
    publishedAt: "2023-11-06T10:00:00Z",
  },
  {
    slug: "neon-requiem-memory-as-currency",
    movie: "neon-requiem",
    title: "Memory as currency",
    reviewerName: "Priya Raman",
    reviewExcerpt: "A thinking person's cyberpunk thriller with a genuinely unsettling central idea.",
    reviewBody: [
      "Neon Requiem looks like a dozen films you've seen, but it thinks like very few of them.",
      "Lena Moreau is magnetic as a woman who has sold so much of herself she's no longer sure what's left.",
    ],
    spoilerContent: [
      "The 'nonexistent man' is Kaia herself — her identity sold off piece by piece years ago. A second viewing becomes essential.",
    ],
    storyRating: 3.5,
    performancesRating: 3.5,
    visualsRating: 4.5,
    overallRating: 3.5,
    publishedAt: "2025-02-05T10:00:00Z",
  },
  {
    slug: "salt-and-ember-a-tender-week",
    movie: "salt-and-ember",
    title: "A tender, temporary week",
    reviewerName: "Clara Bennett",
    reviewExcerpt: "Small, warm and honest about the romances we know can't last.",
    reviewBody: ["Byrne and Arcand have an easy, lived-in chemistry that makes the inevitable goodbye sting."],
    storyRating: 3,
    performancesRating: 3.5,
    visualsRating: 3.5,
    overallRating: 3.5,
    publishedAt: "2021-09-18T10:00:00Z",
  },
  {
    slug: "the-cartographers-daughter-old-school",
    movie: "the-cartographers-daughter",
    title: "Adventure of the old school",
    reviewerName: "Marcus Hale",
    reviewExcerpt: "Sweeping and sincere, though its 141 minutes are felt.",
    reviewBody: ["The mountain photography is breathtaking; the pacing less so."],
    storyRating: 3,
    performancesRating: 3.5,
    visualsRating: 4.5,
    overallRating: 3.5,
    publishedAt: "2022-10-25T10:00:00Z",
  },
  {
    slug: "static-bloom-a-quiet-survival-story",
    movie: "static-bloom",
    title: "A quiet survival story",
    reviewerName: "Jonah Whitley",
    reviewExcerpt: "Mensah is riveting in a near-solo performance that makes science feel like prayer.",
    reviewBody: ["The single greenhouse glowing against an endless red horizon becomes iconic within minutes."],
    storyRating: 3,
    performancesRating: 3.5,
    visualsRating: 3.5,
    overallRating: 3,
    publishedAt: "2025-04-22T10:00:00Z",
  },
  {
    slug: "midnight-at-the-paloma-smoke-and-mirrors",
    movie: "midnight-at-the-paloma",
    title: "Smoke, mirrors and a perfect hotel",
    reviewerName: "Clara Bennett",
    reviewExcerpt: "A twisty noir that wears its influences proudly and still surprises.",
    reviewBody: ["The Hotel Paloma is the film's best character: a labyrinth of brass, marble and secrets."],
    storyRating: 3.5,
    performancesRating: 3.5,
    visualsRating: 4,
    overallRating: 3.5,
    publishedAt: "2019-09-02T10:00:00Z",
  },
  {
    slug: "paper-kingdoms-gentle-and-slight",
    movie: "paper-kingdoms",
    title: "Gentle and slight",
    reviewerName: "Marcus Hale",
    reviewExcerpt: "Pleasant rather than profound.",
    reviewBody: ["A likeable comedy that never quite finds its second gear."],
    storyRating: 2.5,
    performancesRating: 3,
    visualsRating: 2.5,
    overallRating: 2.5,
    publishedAt: "2020-06-15T10:00:00Z",
  },
  {
    slug: "long-way-north-grief-on-the-road",
    movie: "long-way-north",
    title: "Grief on the open road",
    reviewerName: "Priya Raman",
    reviewExcerpt: "Funny, sad and honest about families who love each other badly.",
    reviewBody: ["The sibling bickering is so specific it hurts. The landscapes are so vast they heal."],
    storyRating: 3,
    performancesRating: 3.5,
    visualsRating: 3.5,
    overallRating: 3,
    publishedAt: "2018-12-10T10:00:00Z",
  },
  {
    slug: "hollow-season-atmosphere-over-answers",
    movie: "hollow-season",
    title: "All atmosphere, few answers",
    reviewerName: "Jonah Whitley",
    reviewExcerpt: "Corrigan builds dread masterfully, then doesn't know what to do with it.",
    reviewBody: ["For an hour it is one of the most unnerving films of the year. Then the mythology arrives, and the spell breaks."],
    storyRating: 2,
    performancesRating: 3,
    visualsRating: 3.5,
    overallRating: 2.5,
    publishedAt: "2024-10-28T10:00:00Z",
  },
  {
    slug: "brass-and-bone-a-familiar-tune",
    movie: "brass-and-bone",
    title: "A solid groove, a familiar tune",
    reviewerName: "Marcus Hale",
    reviewExcerpt: "Great music, great atmosphere, and a heist plot that plays the standards.",
    reviewBody: ["The club scenes swing. The crime scenes plod."],
    storyRating: 2.5,
    performancesRating: 3.5,
    visualsRating: 3,
    overallRating: 3,
    publishedAt: "2016-05-24T10:00:00Z",
  },
  {
    slug: "tidewater-tight-but-predictable",
    movie: "tidewater",
    title: "Tight, tense and a little predictable",
    reviewerName: "Priya Raman",
    reviewExcerpt: "A lean storm-bound thriller whose twist doesn't surprise.",
    reviewBody: ["Fiona Grant is excellent, and the single-location storm setting is used cleverly."],
    storyRating: 2,
    performancesRating: 3,
    visualsRating: 3,
    overallRating: 2.5,
    publishedAt: "2015-03-16T10:00:00Z",
  },
];

export const seedSettings = {
  siteTitle: "Second Take",
  homepageLayout: "list" as const,
  featuredMovie: "the-quiet-harbor",
  themePreference: "light" as const,
  footerDescription:
    "An independent journal of film criticism — considered reviews, written slowly, for people who stay for the credits.",
};
