import { createFileRoute } from "@tanstack/react-router";

// Private signpost page: deliberately unlisted (not in the nav, not in the
// sitemap, noindex). The actual numbers live in GoatCounter behind Joel's
// login — nothing sensitive and no API key is exposed here.
export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — XyloMining" },
      {
        name: "description",
        content: "Private analytics signpost for XyloMining.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Private
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">Analytics</h1>
      <p className="mt-4 text-muted-foreground">
        Page views and outbound click events for xylomining.github.io are
        tracked with GoatCounter. The dashboard itself sits behind Joel's
        login, so the numbers are not public and no API key is exposed on
        this site.
      </p>
      <p className="mt-6">
        <a
          href="https://xylomining.goatcounter.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Open the GoatCounter dashboard
        </a>
      </p>
      <h2 className="mt-10 text-xl font-semibold">What is tracked</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>A page view for every page on the site.</li>
        <li>
          Click events for outbound links, labelled by destination — for
          example <code>click-gomining-referral</code>,{" "}
          <code>click-youtube</code> and <code>click-x</code>.
        </li>
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">
        Tip: in the GoatCounter settings, enable ignoring your own visits so
        checking the site does not inflate the counts.
      </p>
    </div>
  );
}
