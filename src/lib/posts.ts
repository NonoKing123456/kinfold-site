export type Block = { p: string } | { h2: string } | { quote: string } | { ul: string[] }

export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  minutes: number
  author: string
  bg: string
  body: Block[]
}

export const POSTS: Post[] = [
  {
    slug: "fair-not-equal",
    title: "Fair, not equal: how to split bills when you earn different amounts",
    excerpt:
      "Splitting everything 50/50 feels simple — until one of you earns twice as much. Here are three fairer models and how to pick one together.",
    category: "Guides",
    date: "2026-11-18",
    minutes: 6,
    author: "Jonas Weber",
    bg: "bg-lime",
    body: [
      {
        p: "Ask ten couples how they split the bills and you'll get eleven answers. The most common one — straight down the middle — is also the one most likely to cause quiet resentment when incomes don't match.",
      },
      { h2: "Model 1: Proportional to income" },
      {
        p: "Each person contributes the same percentage of their take-home pay. If Alex earns 58% of the household income, Alex covers 58% of shared costs. It's the model most money coaches recommend, because everyone feels the bills equally.",
      },
      { h2: "Model 2: Equal shared, unequal fun" },
      {
        p: "Split essentials 50/50, but let the higher earner cover more of the 'nice to haves' — dinners out, holidays, the good coffee. It keeps the basics simple while acknowledging the gap.",
      },
      { h2: "Model 3: Everything in one pot" },
      {
        p: "Pool all income and pay everything from it, with a personal allowance each. It's the most 'together' model, and it works best for couples with long-term plans and similar spending habits.",
      },
      { quote: "The right model is the one you both chose on purpose — not the one you drifted into." },
      { h2: "How to choose" },
      {
        ul: [
          "Agree on what counts as 'shared' before you pick a ratio",
          "Try a model for three months, then review it together",
          "Revisit whenever income changes — raises, career breaks, a new baby",
        ],
      },
      {
        p: "Whatever you choose, write it down. Kinfold lets you set a rule per category, so groceries can be split by income while streaming stays 50/50.",
      },
    ],
  },
  {
    slug: "money-date",
    title: "The 20-minute money date that saved our Sundays",
    excerpt: "A tiny weekly ritual for talking about money without it turning into a fight. Snacks strongly encouraged.",
    category: "Relationships",
    date: "2026-10-30",
    minutes: 4,
    author: "Lena Ortiz",
    bg: "bg-peach",
    body: [
      {
        p: "Money conversations go badly when they only happen in a crisis. The fix is boring and brilliant: talk about it on purpose, briefly, every week.",
      },
      { h2: "The agenda" },
      {
        ul: [
          "5 minutes: celebrate a win, however small",
          "10 minutes: look at the week ahead — bills, plans, anything unusual",
          "5 minutes: check in on one shared goal",
        ],
      },
      { quote: "Keep it short, keep it kind, and stop when the timer goes off." },
      { p: "After a month it stops feeling like admin and starts feeling like planning your life together — which, honestly, it is." },
    ],
  },
  {
    slug: "shared-house-bills",
    title: "Five rules for bills in a shared house (that nobody will hate)",
    excerpt:
      "Moving in with friends? Agree on these five things in week one and save yourself a year of passive-aggressive notes on the fridge.",
    category: "Households",
    date: "2026-10-02",
    minutes: 5,
    author: "Sam Okafor",
    bg: "bg-sky",
    body: [
      {
        p: "Shared houses run on goodwill, and nothing burns through goodwill faster than a mystery electricity bill. A few agreements up front keep things friendly.",
      },
      { h2: "The five rules" },
      {
        ul: [
          "Decide which bills are shared and which are personal",
          "Pick one person per bill to pay it, and rotate yearly",
          "Split by room size if rooms differ a lot",
          "Settle up on the same day every month",
          "Keep every receipt in one shared place",
        ],
      },
      { p: "That last one is where an app earns its keep: everyone can see every bill, and nobody has to be the house accountant." },
    ],
  },
]

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
