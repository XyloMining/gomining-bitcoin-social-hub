import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "@/components/SiteChrome";
import { ReferralCard } from "@/components/Cards";
import { referrals } from "@/lib/site";

/**
 * Unlisted page for the long-form video "Honeygain vs GoMining vs GPU Mining".
 * Not linked from the menu, not in the sitemap, and marked noindex: it is reached only through the video's link.
 * Every figure is Xylo's own, from his apps and exports, as of 8 Dec 2026.
 */
const TITLE = "Honeygain vs GoMining vs GPU Mining: my month | Xylo Mining";
const DESC = "My referral links for GoMining, Honeygain and Unmineable, plus the full write-up of a month running all three side by side. My own numbers, not typical results.";
const URL = "https://xylomining.github.io/honeygain-vs-gomining-vs-gpu-mining/";

export const Route = createFileRoute("/honeygain-vs-gomining-vs-gpu-mining")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: MonthTest,
});

const pick = (name: string) => referrals.find((r) => r.name === name)!;
const three = ["GoMining", "Honeygain", "Unmineable"].map(pick);

const gomining = [
  { period: "7-13 Nov", days: "7 days", net: "$8.05", note: "Net of maintenance, from the app" },
  { period: "15-20 Nov", days: "6 days", net: "$5.56", note: "From the GoMining export" },
  { period: "21-27 Nov", days: "7 days", net: "$5.30", note: "From the GoMining export" },
  { period: "1-7 Dec", days: "7 days", net: "$1.75", note: "Includes the reward protection days" },
];
const december = [
  { d: "1 Dec", gross: "$3.12", maint: "$2.61", net: "$0.51" },
  { d: "2 Dec", gross: "$3.14", maint: "$2.62", net: "$0.52" },
  { d: "3 Dec", gross: "$3.11", maint: "$2.60", net: "$0.51" },
  { d: "4 Dec", gross: "$2.83", maint: "$2.63", net: "$0.20" },
  { d: "5-7 Dec", gross: "$0.14", maint: "$0.14", net: "$0.00" },
];
const gpu = [
  { snap: "To 14 Nov", v: "$3.14" },
  { snap: "To 22 Nov", v: "$1.51" },
  { snap: "To 28 Nov", v: "$3.12" },
  { snap: "To 8 Dec", v: "$2.45" },
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>{head.map((h) => <th key={h} className="border-b border-border px-3 py-2 text-left font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>{r.map((c, i) => <td key={i} className="border-b border-border px-3 py-2 text-muted-foreground">{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MonthTest() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pt-12 pb-8">
        <p className="eyebrow">From the video · figures as of 8 December 2026</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">Honeygain vs GoMining vs GPU mining: my month</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          I ran all three side by side for about a month and wrote down what each one paid and what it cost. These are my own numbers from my own apps. They are not typical results and not a promise, and some of them are estimates.
        </p>

        <p className="mt-6 border border-gold bg-card p-5 text-sm">
          The links below are referral links, and I may receive a benefit if you sign up through them. Mining and apps like these have costs and risks, and returns are not guaranteed. This is not financial advice.
        </p>

        <section className="pt-10" aria-labelledby="links">
          <h2 id="links" className="text-3xl">The three links</h2>
          <p className="mt-3 text-muted-foreground">Everything I used in the test, with my codes.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {three.map((r) => <ReferralCard key={r.name} r={r} />)}
          </div>
        </section>

        <section className="pt-12" aria-labelledby="short">
          <h2 id="short" className="text-3xl">The short version</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            <li><span className="font-medium">GoMining</span> earned the most: $20.66 after maintenance over 27 documented days. It also moved the most, and it went quiet when Bitcoin's price fell in early December.</li>
            <li><span className="font-medium">Honeygain</span> earned $6.97 since I started on 6 November. Small, but it only went one way: up.</li>
            <li><span className="font-medium">GPU mining</span> showed $10.22 in rewards across four 7-day snapshots, but electricity ate most of it. Roughly break even, and that one is an estimate.</li>
          </ul>
        </section>

        <section className="pt-10" aria-labelledby="setup">
          <h2 id="setup" className="text-3xl">The setup</h2>
          <p className="mt-4 leading-relaxed">
            Honeygain says it lets you earn passive income by sharing your unused internet bandwidth, and in the app one thousand credits is worth one dollar. My GoMining digital miner is about 120 terahash and earns daily Bitcoin rewards, minus a maintenance charge. For GPU mining I use two machines, a laptop with a 2050 graphics card and a PC with a 4070, mining through Unmineable. All three apps show earnings in dollars, which keeps the comparison fair.
          </p>
          <p className="mt-4 leading-relaxed">
            Ground rules: GoMining numbers are after the maintenance charge, which covers electricity and service. GPU numbers are the app's rewards, and I take electricity off separately. I took snapshots from my apps and exports about once a week, so some days are missing. I took my GoMining rewards as Bitcoin payouts rather than reinvesting them, so the dollar values use each day's rate.
          </p>
        </section>

        <section className="pt-10" aria-labelledby="honeygain">
          <h2 id="honeygain" className="text-3xl">Honeygain: small and steady</h2>
          <p className="mt-4 leading-relaxed">
            Since I started on 6 November the app shows nearly 7,000 credits earned, which is $6.97. The first three weekly totals were $1.42, $1.29 and $1.15. The last stretch, a little over ten days from 28 November to 8 December, added $3.08. It is the smallest of the three, but there is no Bitcoin price to watch, and the total only ever moved up for me.
          </p>
        </section>

        <section className="pt-10" aria-labelledby="gomining">
          <h2 id="gomining" className="text-3xl">GoMining: the biggest earner, and the most volatile</h2>
          <p className="mt-4 leading-relaxed">
            Here are my rewards after maintenance for the four periods I have data for. They add up to $20.66 over 27 days.
          </p>
          <Table head={["Period", "Length", "After maintenance", "Source"]} rows={gomining.map((g) => [g.period, g.days, g.net, g.note])} />
          <p className="mt-6 leading-relaxed">
            Why the fall? Look at a normal November day. The reward before maintenance was about $3.40, and maintenance took about $2.60, which left less than a dollar. That gap is thin. GoMining's own docs describe it as Net Reward = Pool Reward minus (Electricity + Service), adjusted for any discounts. When Bitcoin's price dropped in early December, the reward in dollars fell while maintenance stayed roughly where it was:
          </p>
          <Table head={["Day", "Reward", "Maintenance", "Left"]} rows={december.map((d) => [d.d, d.gross, d.maint, d.net])} />
          <h3 className="mt-8 text-2xl">Reward protection</h3>
          <p className="mt-3 leading-relaxed">
            Then something I had not planned for. When Bitcoin's price dropped below the protection threshold, my account went into reward protection for a few days. Those days showed no reward and no maintenance charge, so I spent nothing on electricity or maintenance, and I earned nothing from the miner either. A small part of the miner kept running on those days, but its reward and its charge almost cancelled out, which is why 5 to 7 December sit at about zero in the table.
          </p>
        </section>

        <section className="pt-10" aria-labelledby="gpu">
          <h2 id="gpu" className="text-3xl">GPU mining: rewards, then electricity</h2>
          <p className="mt-4 leading-relaxed">
            The Unmineable app showed these 7-day rewards across both graphics cards. They add up to $10.22.
          </p>
          <Table head={["Snapshot", "7-day rewards"]} rows={gpu.map((g) => [g.snap, g.v])} />
          <p className="mt-6 leading-relaxed">
            But GPUs run on electricity. My 2050 laptop pulls about 45 watts. At my tariff of 33 Australian cents per kilowatt hour, running it around the clock costs about $7.04 over 28 days (assuming it ran all day, which I have not confirmed hour by hour). The 4070 PC averaged about 166 watts in my power log and earned very little. Putting it together, GPU mining was roughly break even at best. My 4070 running hours are only partly measured, so treat this one as an estimate.
          </p>
        </section>

        <section className="pt-10" aria-labelledby="side">
          <h2 id="side" className="text-3xl">Side by side</h2>
          <Table
            head={["", "Result", "Window", "Cost to know about"]}
            rows={[
              ["GoMining", "$20.66 after maintenance", "27 days", "The cost of the miner itself is not included"],
              ["Honeygain", "$6.97", "33 days", "Needs no miner"],
              ["GPU mining", "Roughly break even after electricity (estimate)", "About 28 days", "Electricity for both machines; 4070 hours only partly measured"],
            ]}
          />
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The windows are not identical, so read this as a rough picture, not an exact scoreboard.
          </p>
        </section>

        <section className="pt-10" aria-labelledby="missing">
          <h2 id="missing" className="text-3xl">What these numbers leave out</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Money in is different for each. Honeygain needs no miner. GoMining needs a digital miner, which has a cost I have left out.</li>
            <li>Missing days: there is no GoMining data for 14 November or 28 to 30 November.</li>
            <li>GoMining swings with Bitcoin's price, as the last two weeks showed.</li>
            <li>One month is a small sample. Past results here say nothing about what happens next.</li>
          </ul>
        </section>

        <section className="pt-10" aria-labelledby="takeaway">
          <h2 id="takeaway" className="text-3xl">My takeaway</h2>
          <p className="mt-4 leading-relaxed">
            For me, over this month, the GoMining miner earned the most, but it also moved the most and went quiet when the price fell. Honeygain was small and steady. GPU mining barely covered its own electricity. If you are choosing between them, start with the number that matters most: what is left after costs.
          </p>
        </section>

        <section className="pt-10" aria-labelledby="sources">
          <p id="sources" className="eyebrow">Sources</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><a href="https://www.honeygain.com/features" target="_blank" rel="noreferrer" className="text-gold-deep underline-offset-4 hover:underline">Honeygain: How does Honeygain work?</a></li>
            <li><a href="https://docs.gomining.com/en/product/miners/maintenance-fees-and-discounts" target="_blank" rel="noreferrer" className="text-gold-deep underline-offset-4 hover:underline">GoMining docs: maintenance fees and discounts</a></li>
            <li><a href="https://forklog.com/en/what-is-a-digital-miner-and-how-can-you-mine-bitcoin-with-nfts/" target="_blank" rel="noreferrer" className="text-gold-deep underline-offset-4 hover:underline">Forklog: What is a digital miner</a></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">All earnings figures are my own, from my apps and GoMining exports. Not typical results. Not financial advice.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
