export interface Broadcaster {
  slug: string;
  name: string;
  leagues: string[];
  countries: string[];
  pricing: string;
  url: string;
  uniqueNote: string;
}

export const broadcasters: Broadcaster[] = [
  {
    slug: "dazn",
    name: "DAZN",
    leagues: ["UEFA Champions League", "Bundesliga", "Serie A", "La Liga"],
    countries: ["US", "CA", "UK", "DE", "IT"],
    pricing: "From $19.99/mo depending on country and add-on tier",
    url: "https://www.dazn.com/",
    uniqueNote: "DAZN is not a single global service — it is a per-country portfolio, and what you get in Canada is not what you get in Germany, Italy, or the UK. In Canada, DAZN is a primary home for UEFA Champions League football. In Germany and Italy, DAZN carries domestic league rights alongside the Champions League. The catch for US viewers is that DAZN has lost most top-tier football rights in the US market to Paramount+ and ESPN+, so a US DAZN subscription is now primarily a boxing and NFL Game Pass International service rather than a football service. Before subscribing, check the DAZN lineup page for your specific country — the price and the league list are different in each market, and a US subscription will not unlock Canadian or European content.",
  },
  {
    slug: "espn-plus",
    name: "ESPN+",
    leagues: ["La Liga", "Bundesliga", "FA Cup", "NHL", "MLS"],
    countries: ["US"],
    pricing: "$11.99/mo or $119.99/yr standalone",
    url: "https://plus.espn.com/",
    uniqueNote: "ESPN+ is the US-only streaming tier of ESPN, and it is best understood by what it does not carry. It does not carry Premier League — NBC holds those rights and streams every match on Peacock. It does not carry NFL — Sunday afternoon games are on CBS and Fox, Sunday Night Football is on NBC and Peacock, and Thursday Night Football is on Amazon Prime. What ESPN+ does carry is La Liga, Bundesliga, FA Cup, NHL out-of-market games, MLS out-of-market games, UFC pay-per-views, and a large college sports library. The cheapest way to subscribe is usually the Disney Bundle (Disney+, Hulu, and ESPN+ together), which often costs less per month than ESPN+ standalone. If you are shopping specifically for Premier League or NFL coverage, ESPN+ is the wrong service.",
  },
  {
    slug: "peacock",
    name: "Peacock",
    leagues: ["Premier League", "NFL Sunday Night Football"],
    countries: ["US"],
    pricing: "Premium $11.99/mo or $79.99/yr",
    url: "https://www.peacocktv.com/",
    uniqueNote: "Peacock is the exclusive US streaming home for the Premier League — all 380 matches per season, including the Saturday 3pm window that is blacked out on UK television but available to US viewers. This is the single most important fact for US-based Premier League fans: if you only subscribe to one service for English football, this is it. NBC and USA Network carry a subset of matches on cable, and a cable login can serve as a backup, but Peacock is the only way to get every match. Peacock also carries NBC's Sunday Night Football package and a rotating selection of other live sports. Pricing is $11.99/month or $79.99/year for Premium. The ad-supported tier is cheaper but does not include live Premier League matches, so if football is your reason for subscribing, you need the Premium tier.",
  },
  {
    slug: "dstv",
    name: "DSTV",
    leagues: ["Premier League", "UEFA Champions League", "La Liga"],
    countries: ["Kenya", "Tanzania", "Nigeria", "South Africa"],
    pricing: "Compact from KES 2,900/mo",
    url: "https://www.dstv.com/",
    uniqueNote: "DSTV is the dominant pay-TV platform in sub-Saharan Africa, and its sports brand is SuperSport. If you are in Kenya, Tanzania, Nigeria, or South Africa and want to watch Premier League, Champions League, or La Liga legally, DSTV is almost always the answer — SuperSport holds the broadcast rights to most major football competitions across the region. The service is sold in tiers: Compact (around KES 2,900 per month in Kenya) carries a subset of SuperSport channels, while Compact Plus and Premium carry the full SuperSport lineup including the secondary channels that show the less-prominent fixtures. If you do not want a satellite dish, the DSTV Stream app delivers the same channels over the internet. Check the current channel lineup for your specific tier before subscribing, because the split of matches between Compact and Premium changes from season to season.",
  },
];