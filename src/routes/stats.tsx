import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header, Footer, SectionTitle } from "@/components/SiteChrome";
import { fmtCount, isStatsFile, total, type PlatformStats, type StatsFile } from "@/lib/stats";

const TITLE = "Channel Stats: Views, Likes and Followers | Xylo Mining";
const DESC =
  "Total views, likes and followers across every Xylo Mining channel (YouTube, TikTok, Instagram, Reddit and X), updated from the platforms' own public numbers.";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://xylomining.github.io/stats/" }],
  }),
  component: Stats,
});

function Tile({ k, v, sub }: { k: string; v: string; sub?: string }) {
  return (
    <div className="border border-border bg-card p-5">
      <p className="eyebrow">{k}</p>
      <p className="mt-2 font-display text-4xl">{v}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

function StatRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-border py-2 first:border-t-0">
      <dt className="text-sm text-muted-foreground">{k}</dt>
      <dd className="font-display text-xl">{v}</dd>
    </div>
  );
}

function SocialCard({ p }: { p: PlatformStats }) {
  const isReddit = p.platform === "Reddit";
  return (
    <article className="border border-border bg-card p-5">
      <h3 className="text-2xl">{p.platform}</h3>
      {p.handle && <p className="mt-1 text-sm text-muted-foreground">{p.handle}</p>}
      <dl className="mt-4">
        <StatRow k="Followers" v={fmtCount(p.followers)} />
        <StatRow k="Posts" v={fmtCount(p.posts)} />
        {isReddit ? (
          <>
            <StatRow k="Karma" v={fmtCount(p.karma)} />
            <StatRow k="Post karma" v={fmtCount(p.postKarma)} />
            <StatRow k="Comment karma" v={fmtCount(p.commentKarma)} />
            <StatRow k="Comments made" v={fmtCount(p.comments)} /><StatRow k="Contributions (posts + comments)" v={fmtCount(p.contributions)} /><StatRow k="Total post score" v={fmtCount(p.postScore)} /><StatRow k="Comments received on posts" v={fmtCount(p.commentsReceived)} />
          </>
        ) : (
          <><StatRow k="Following" v={fmtCount(p.following)} /><StatRow k="Reposts received" v={fmtCount(p.reposts)} /></>
        )}
      </dl>
    </article>
  );
}

/** Shown only if stats.json cannot be loaded. Keep in step with the live file when it changes by hand. */
const FALLBACK: StatsFile = {
  updated: "2026-12-31T00:00:00.000Z",
  manualAsOf: "2026-12-31",
  platforms: [
    { platform: "YouTube", handle: "@xylomining", followers: 2, views: 564, likes: 3, videos: 38 },
    { platform: "TikTok", handle: "@xylo_mining", followers: 8, views: 9211, likes: 103, videos: 80 },
    { platform: "Instagram", handle: "@xylo_mining", followers: 4, views: 1990, likes: 4, videos: 80 },
    {
      platform: "Reddit", handle: "u/xylo_mining", followers: 13, views: null, likes: null, videos: null,
      posts: 69, karma: 2929, postKarma: 2644, commentKarma: 285, contributions: 395, comments: 326, postScore: 4429, commentsReceived: 560,
    },
    {
      platform: "X", handle: "@Xylo_Mining", followers: 171, views: null, likes: null, videos: null,
      posts: 640, following: 377, reposts: 15,
    },
  ],
};

function Stats() {
  const [stats, setStats] = useState<StatsFile | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    fetch("/stats.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        if (!live) return;
        if (isStatsFile(d)) setStats(d);
        else setFailed(true);
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);
  const data = stats ?? (failed ? FALLBACK : null);
  const ps = data?.platforms ?? [];
  const videoPlatforms = ps.filter((p) => p.platform !== "X" && p.platform !== "Reddit");
  const socials = ["X", "Reddit"]
    .map((name) => ps.find((p) => p.platform === name))
    .filter((p): p is PlatformStats => !!p);
  const updated = data
    ? new Date(data.updated).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })
    : "";
  const manualAsOf = data?.manualAsOf
    ? new Date(`${data.manualAsOf}T00:00:00`).toLocaleDateString("en-AU", {
        day: "numeric", month: "long", year: "numeric",
      })
    : null;
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14">
        <SectionTitle
          eyebrow="Channel stats"
          title="Views, likes and followers"
          intro="Every number the platforms show publicly, in one place. No inflated claims: if a platform does not publish a total, it says n/a." /><div className="mt-6 border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">Views, likes and followers across YouTube (@xylomining), TikTok, Instagram, Reddit and X (@Xylo_Mining), updated from each platform's public numbers. Behind the channels are 16 BTC miners plus 1 TF AI miner: 120.76 TH at 14.91 W/TH, with rewards of $1,017.038 this year and $1,084.365 all time as of 30 December 2026.</div><span hidden data-intro-end="
        />
        {!data ? (
          <p className="mt-10 border border-border bg-card p-5 text-sm text-muted-foreground" role="status">
            Loading the latest numbers…
          </p>
        ) : (
          <>
            {failed && (
              <p className="mt-10 border border-border bg-card p-5 text-sm text-muted-foreground" role="alert">
                The live stats file could not be loaded, so these are the last known numbers from {updated}.
              </p>
            )}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <Tile k="Total views" v={fmtCount(total(ps, "views"))} sub="YouTube, TikTok and Instagram" />
              <Tile k="Total likes" v={fmtCount(total(ps, "likes"))} sub="Including YouTube video likes" />
              <Tile k="Total followers" v={fmtCount(total(ps, "followers"))} sub="Subscribers and followers, all channels" />
            </div>
            <section className="mt-14" aria-labelledby="by-h">
              <h2 id="by-h" className="text-3xl">By platform</h2>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[32rem] border border-border text-sm">
                  <thead className="bg-card text-left">
                    <tr>
                      <th className="p-3">Platform</th>
                      <th className="p-3 text-right">Followers</th>
                      <th className="p-3 text-right">Views</th>
                      <th className="p-3 text-right">Likes</th>
                      <th className="p-3 text-right">Videos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {videoPlatforms.map((p) => (
                      <tr key={p.platform} className="border-t border-border">
                        <th scope="row" className="p-3 text-left font-normal">
                          {p.platform}
                          {p.handle && <span className="block text-xs text-muted-foreground">{p.handle}</span>}
                        </th>
                        <td className="p-3 text-right">{fmtCount(p.followers)}</td>
                        <td className="p-3 text-right">{fmtCount(p.views)}</td>
                        <td className="p-3 text-right">{fmtCount(p.likes)}</td>
                        <td className="p-3 text-right">{fmtCount(p.videos)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            {socials.length > 0 && (
              <section className="mt-14" aria-labelledby="social-h">
                <h2 id="social-h" className="text-3xl">X and Reddit</h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Posts, followers and (for Reddit) karma, counted from the public profiles
                  {manualAsOf ? ` on ${manualAsOf}` : ""}. Neither platform publishes a public views or likes
                  total for these accounts, so they sit outside the table above; karma is not counted as likes.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {socials.map((p) => (
                    <SocialCard key={p.platform} p={p} />
                  ))}
                </div>
              </section>
            )}
            <p className="mt-8 max-w-2xl text-xs text-muted-foreground">
              Last updated {updated}. These are the numbers the platforms show publicly. "n/a" means that
              platform does not publish that total. YouTube likes are the sum of the likes on each video, as
              YouTube does not give a channel-wide likes total.
            </p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
